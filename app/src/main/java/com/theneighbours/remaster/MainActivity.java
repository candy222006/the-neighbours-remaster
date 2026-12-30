package com.theneighbours.remaster;

import android.app.Activity;
import android.app.AlertDialog;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.pm.ActivityInfo;
import android.graphics.Color;
import android.net.Uri;
import android.os.Bundle;
import android.os.Environment;
import android.view.Gravity;
import android.view.MotionEvent;
import android.view.View;
import android.view.ViewConfiguration;
import android.webkit.JavascriptInterface;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.widget.Button;
import android.widget.CheckBox;
import android.widget.FrameLayout;
import android.widget.LinearLayout;
import android.widget.RadioButton;
import android.widget.RadioGroup;
import android.widget.ScrollView;
import android.widget.SeekBar;
import android.widget.TextView;
import android.widget.Toast;

import androidx.core.content.FileProvider;
import androidx.core.graphics.Insets;
import androidx.core.view.ViewCompat;
import androidx.core.view.WindowCompat;
import androidx.core.view.WindowInsetsCompat;
import androidx.core.view.WindowInsetsControllerCompat;
import androidx.webkit.WebViewAssetLoader;
import androidx.webkit.WebViewClientCompat;

import org.json.JSONException;
import org.json.JSONObject;

import java.io.File;
import java.io.FileOutputStream;
import java.io.IOException;
import java.nio.charset.StandardCharsets;

import android.window.OnBackInvokedCallback;
import android.window.OnBackInvokedDispatcher;

public final class MainActivity extends Activity {
    private static final String START_URL =
            "https://appassets.androidplatform.net/assets/www/index.html";
    private static final String PREFS = "neighbours_layout_editor";
    private static final int IMPORT_PROFILE = 4102;

    private FrameLayout container;
    private WebView webView;
    private SharedPreferences preferences;
    private TextView editorButton;
    private OnBackInvokedCallback backInvokedCallback;
    private int safeInsetLeft;
    private int safeInsetTop;
    private int safeInsetRight;
    private int safeInsetBottom;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        preferences = getSharedPreferences(PREFS, MODE_PRIVATE);

        getWindow().setStatusBarColor(Color.TRANSPARENT);
        getWindow().setNavigationBarColor(Color.TRANSPARENT);
        WindowCompat.setDecorFitsSystemWindows(getWindow(), false);

        container = new FrameLayout(this);
        container.setFocusableInTouchMode(true);
        container.setBackgroundColor(Color.rgb(16, 24, 19));
        ViewCompat.setOnApplyWindowInsetsListener(container, (view, windowInsets) -> {
            Insets safe = windowInsets.getInsets(WindowInsetsCompat.Type.systemBars()
                    | WindowInsetsCompat.Type.displayCutout());
            safeInsetLeft = safe.left;
            safeInsetTop = safe.top;
            safeInsetRight = safe.right;
            safeInsetBottom = safe.bottom;
            positionEditorButton();
            return windowInsets;
        });
        if (android.os.Build.VERSION.SDK_INT >= android.os.Build.VERSION_CODES.P) {
            android.view.WindowManager.LayoutParams windowAttributes = getWindow().getAttributes();
            windowAttributes.layoutInDisplayCutoutMode =
                    android.view.WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES;
            getWindow().setAttributes(windowAttributes);
        }

        WebViewAssetLoader assetLoader = new WebViewAssetLoader.Builder()
                .addPathHandler("/assets/", new WebViewAssetLoader.AssetsPathHandler(this))
                .build();

        webView = new WebView(this);
        WebSettings settings = webView.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setDatabaseEnabled(true);
        settings.setAllowFileAccess(false);
        settings.setAllowContentAccess(true);
        settings.setSupportZoom(false);
        settings.setBuiltInZoomControls(false);
        settings.setDisplayZoomControls(false);
        settings.setMediaPlaybackRequiresUserGesture(true);
        settings.setLoadsImagesAutomatically(true);
        settings.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        webView.setBackgroundColor(Color.rgb(23, 29, 27));
        webView.setOverScrollMode(View.OVER_SCROLL_NEVER);
        webView.addJavascriptInterface(new LayoutBridge(), "NeighboursLayout");
        webView.setWebViewClient(new WebViewClientCompat() {
            @Override
            public android.webkit.WebResourceResponse shouldInterceptRequest(
                    WebView view, WebResourceRequest request) {
                return assetLoader.shouldInterceptRequest(request.getUrl());
            }

            @Override
            public android.webkit.WebResourceResponse shouldInterceptRequest(
                    WebView view, String url) {
                return assetLoader.shouldInterceptRequest(android.net.Uri.parse(url));
            }

            @Override
            public void onPageFinished(WebView view, String url) {
                applyLayoutProfile();
            }
        });

        container.addView(webView, new FrameLayout.LayoutParams(
                FrameLayout.LayoutParams.MATCH_PARENT,
                FrameLayout.LayoutParams.MATCH_PARENT));

        editorButton = new TextView(this);
        editorButton.setText("⚙  EDIT LAYOUT");
        editorButton.setTextColor(Color.rgb(247, 241, 232));
        editorButton.setTextSize(11);
        editorButton.setTypeface(android.graphics.Typeface.DEFAULT_BOLD);
        editorButton.setLetterSpacing(0.08f);
        editorButton.setGravity(Gravity.CENTER);
        editorButton.setPadding(dp(14), dp(10), dp(14), dp(10));
        editorButton.setBackgroundColor(Color.rgb(65, 86, 69));
        editorButton.setElevation(dp(8));
        editorButton.setContentDescription("Drag to move the layout editor button; tap to open layout settings");
        editorButton.setOnClickListener(v -> showLayoutEditor());
        FrameLayout.LayoutParams editParams = new FrameLayout.LayoutParams(
                FrameLayout.LayoutParams.WRAP_CONTENT, dp(44), Gravity.TOP | Gravity.LEFT);
        container.addView(editorButton, editParams);
        editorButton.setOnTouchListener(createEditorDragListener());
        container.addOnLayoutChangeListener((view, left, top, right, bottom, oldLeft, oldTop, oldRight, oldBottom) -> positionEditorButton());

        setContentView(container);
        applyOrientation();
        hideSystemBars();
        if (android.os.Build.VERSION.SDK_INT >= 33) {
            backInvokedCallback = this::dispatchBackToGame;
            getOnBackInvokedDispatcher().registerOnBackInvokedCallback(
                    OnBackInvokedDispatcher.PRIORITY_DEFAULT, backInvokedCallback);
        }
        webView.loadUrl(START_URL);
    }

    private View.OnTouchListener createEditorDragListener() {
        final int touchSlop = ViewConfiguration.get(this).getScaledTouchSlop();
        return new View.OnTouchListener() {
            private float downRawX;
            private float downRawY;
            private int startX;
            private int startY;
            private boolean dragging;

            @Override public boolean onTouch(View view, MotionEvent event) {
                FrameLayout.LayoutParams params = (FrameLayout.LayoutParams) view.getLayoutParams();
                switch (event.getActionMasked()) {
                    case MotionEvent.ACTION_DOWN:
                        downRawX = event.getRawX();
                        downRawY = event.getRawY();
                        startX = params.leftMargin;
                        startY = params.topMargin;
                        dragging = false;
                        return true;
                    case MotionEvent.ACTION_MOVE:
                        float dx = event.getRawX() - downRawX;
                        float dy = event.getRawY() - downRawY;
                        if (!dragging && Math.hypot(dx, dy) > touchSlop) dragging = true;
                        if (dragging) {
                            int maxX = Math.max(safeInsetLeft + dp(12),
                                    container.getWidth() - editorButton.getWidth() - safeInsetRight - dp(12));
                            int maxY = Math.max(safeInsetTop + dp(12),
                                    container.getHeight() - editorButton.getHeight() - safeInsetBottom - dp(12));
                            params.gravity = Gravity.TOP | Gravity.LEFT;
                            params.leftMargin = clamp(startX + Math.round(dx), safeInsetLeft + dp(12), maxX);
                            params.topMargin = clamp(startY + Math.round(dy), safeInsetTop + dp(12), maxY);
                            view.setLayoutParams(params);
                        }
                        return true;
                    case MotionEvent.ACTION_UP:
                        if (dragging) persistEditorButtonPosition(params);
                        else view.performClick();
                        return true;
                    case MotionEvent.ACTION_CANCEL:
                        if (dragging) persistEditorButtonPosition(params);
                        return true;
                    default:
                        return true;
                }
            }
        };
    }

    private void positionEditorButton() {
        if (container == null || editorButton == null || container.getWidth() == 0
                || editorButton.getWidth() == 0) return;
        int maxX = Math.max(safeInsetLeft + dp(12),
                container.getWidth() - editorButton.getWidth() - safeInsetRight - dp(12));
        int maxY = Math.max(safeInsetTop + dp(12),
                container.getHeight() - editorButton.getHeight() - safeInsetBottom - dp(12));
        int availableX = Math.max(1, maxX - safeInsetLeft - dp(12));
        int availableY = Math.max(1, maxY - safeInsetTop - dp(12));
        int x = safeInsetLeft + dp(12) + Math.round(availableX
                * preferences.getInt("editorX", 9200) / 10000f);
        int y = safeInsetTop + dp(12) + Math.round(availableY
                * preferences.getInt("editorY", 9000) / 10000f);
        FrameLayout.LayoutParams params = (FrameLayout.LayoutParams) editorButton.getLayoutParams();
        int nextX = clamp(x, safeInsetLeft + dp(12), maxX);
        int nextY = clamp(y, safeInsetTop + dp(12), maxY);
        if (params.leftMargin != nextX || params.topMargin != nextY
                || params.gravity != (Gravity.TOP | Gravity.LEFT)) {
            params.gravity = Gravity.TOP | Gravity.LEFT;
            params.leftMargin = nextX;
            params.topMargin = nextY;
            editorButton.setLayoutParams(params);
        }
    }

    private void persistEditorButtonPosition(FrameLayout.LayoutParams params) {
        int maxX = Math.max(safeInsetLeft + dp(12),
                container.getWidth() - editorButton.getWidth() - safeInsetRight - dp(12));
        int maxY = Math.max(safeInsetTop + dp(12),
                container.getHeight() - editorButton.getHeight() - safeInsetBottom - dp(12));
        int availableX = Math.max(1, maxX - safeInsetLeft - dp(12));
        int availableY = Math.max(1, maxY - safeInsetTop - dp(12));
        int x = clamp(params.leftMargin, safeInsetLeft + dp(12), maxX) - safeInsetLeft - dp(12);
        int y = clamp(params.topMargin, safeInsetTop + dp(12), maxY) - safeInsetTop - dp(12);
        preferences.edit()
                .putInt("editorX", clamp(Math.round(x * 10000f / availableX), 0, 10000))
                .putInt("editorY", clamp(Math.round(y * 10000f / availableY), 0, 10000))
                .apply();
    }

    private void setWebRuntimePauseReason(String reason, boolean paused) {
        if (webView == null) return;
        String script = "(function(){const fn=window.__setNativePauseReason;"
                + "if(typeof fn==='function')fn(" + JSONObject.quote(reason) + "," + paused + ");})()";
        webView.evaluateJavascript(script, null);
    }

    private void dispatchBackToGame() {
        if (webView == null) {
            moveTaskToBack(true);
            return;
        }
        webView.evaluateJavascript("(function(){const fn=window.__handleAndroidBack;"
                + "return typeof fn==='function'?fn():'handled';})()", result -> {
            if ("\"exit\"".equals(result)) moveTaskToBack(true);
        });
    }

    private void hideSystemBars() {
        WindowInsetsControllerCompat controller =
                WindowCompat.getInsetsController(getWindow(), getWindow().getDecorView());
        controller.setSystemBarsBehavior(
                WindowInsetsControllerCompat.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
        controller.hide(WindowInsetsCompat.Type.systemBars());
    }

    @Override
    public void onWindowFocusChanged(boolean hasFocus) {
        super.onWindowFocusChanged(hasFocus);
        if (hasFocus) hideSystemBars();
    }

    private int dp(float value) {
        return Math.round(value * getResources().getDisplayMetrics().density);
    }

    private void applyOrientation() {
        String mode = preferences.getString("orientation", "auto");
        int requested = ActivityInfo.SCREEN_ORIENTATION_SENSOR_LANDSCAPE;
        if ("left".equals(mode)) requested = ActivityInfo.SCREEN_ORIENTATION_LANDSCAPE;
        if ("right".equals(mode)) requested = ActivityInfo.SCREEN_ORIENTATION_REVERSE_LANDSCAPE;
        setRequestedOrientation(requested);
    }

    private JSONObject profileJson() throws JSONException {
        JSONObject json = new JSONObject();
        json.put("format", "the-neighbours-layout-profile");
        json.put("version", 1);
        json.put("orientation", preferences.getString("orientation", "auto"));
        json.put("uiScale", preferences.getInt("uiScale", 100));
        json.put("textScale", preferences.getInt("textScale", 100));
        json.put("edgeInset", preferences.getInt("edgeInset", 0));
        json.put("navScale", preferences.getInt("navScale", 100));
        json.put("debugOutlines", preferences.getBoolean("debugOutlines", false));
        json.put("editorX", preferences.getInt("editorX", 9200));
        json.put("editorY", preferences.getInt("editorY", 9000));
        return json;
    }

    private void saveAndApply() {
        applyOrientation();
        applyLayoutProfile();
        positionEditorButton();
    }

    private void applyLayoutProfile() {
        if (webView == null) return;
        final int ui = preferences.getInt("uiScale", 100);
        final int text = preferences.getInt("textScale", 100);
        final int inset = preferences.getInt("edgeInset", 0);
        final int nav = preferences.getInt("navScale", 100);
        final boolean debug = preferences.getBoolean("debugOutlines", false);
        String editorCss = "#app{zoom:var(--tn-ui-scale)}html{font-size:calc(16px * var(--tn-text-scale))}"
                + ".vn-shell{padding-left:var(--tn-edge-inset);padding-right:var(--tn-edge-inset)}"
                + ".topbar,.bottom-bar{min-height:calc(52px * var(--tn-nav-scale))}"
                + ".topbar nav button{font-size:calc(9px * var(--tn-nav-scale))}"
                + (debug ? "*{outline:1px dashed #ff4b4b66!important;outline-offset:-1px}" : "");
        String script = "(function(){"
                + "const root=document.documentElement;"
                + "root.style.setProperty('--tn-ui-scale','" + (ui / 100.0) + "');"
                + "root.style.setProperty('--tn-text-scale','" + (text / 100.0) + "');"
                + "root.style.setProperty('--tn-edge-inset','" + inset + "px');"
                + "root.style.setProperty('--tn-nav-scale','" + (nav / 100.0) + "');"
                + "let s=document.getElementById('tn-layout-editor-style');"
                + "if(!s){s=document.createElement('style');s.id='tn-layout-editor-style';document.head.appendChild(s);}"
                + "s.textContent=" + JSONObject.quote(editorCss) + ";return true;})()";
        webView.evaluateJavascript(script, null);
    }

    private TextView heading(String text) {
        TextView view = new TextView(this);
        view.setText(text);
        view.setTextColor(Color.rgb(224, 195, 157));
        view.setTextSize(13);
        view.setTypeface(android.graphics.Typeface.DEFAULT_BOLD);
        view.setPadding(0, dp(14), 0, dp(5));
        return view;
    }

    private TextView description(String text) {
        TextView view = new TextView(this);
        view.setText(text);
        view.setTextColor(Color.rgb(190, 197, 185));
        view.setTextSize(11);
        view.setPadding(0, 0, 0, dp(5));
        return view;
    }

    private void addSlider(LinearLayout panel, String label, String key,
                           int min, int max, int initial, String suffix) {
        TextView value = new TextView(this);
        value.setTextColor(Color.WHITE);
        value.setTextSize(12);
        value.setPadding(0, dp(4), 0, 0);
        panel.addView(value);
        SeekBar bar = new SeekBar(this);
        bar.setMax(max - min);
        bar.setProgress(preferences.getInt(key, initial) - min);
        Runnable updateLabel = () -> value.setText(label + "  ·  "
                + (bar.getProgress() + min) + suffix);
        updateLabel.run();
        bar.setOnSeekBarChangeListener(new SeekBar.OnSeekBarChangeListener() {
            @Override public void onProgressChanged(SeekBar seekBar, int progress, boolean fromUser) {
                preferences.edit().putInt(key, progress + min).apply();
                updateLabel.run();
                if (fromUser) applyLayoutProfile();
            }
            @Override public void onStartTrackingTouch(SeekBar seekBar) { }
            @Override public void onStopTrackingTouch(SeekBar seekBar) { }
        });
        panel.addView(bar);
    }

    private void showLayoutEditor() {
        LinearLayout panel = new LinearLayout(this);
        panel.setOrientation(LinearLayout.VERTICAL);
        panel.setPadding(dp(18), dp(8), dp(18), dp(18));
        panel.setBackgroundColor(Color.rgb(24, 33, 29));

        panel.addView(heading("ORIENTATION"));
        panel.addView(description("Choose how the phone is held. Changes apply immediately."));
        RadioGroup orientation = new RadioGroup(this);
        orientation.setOrientation(RadioGroup.VERTICAL);
        String[] labels = {"Auto — rotate between both landscape sides",
                "Landscape left", "Landscape right"};
        String[] values = {"auto", "left", "right"};
        String current = preferences.getString("orientation", "auto");
        for (int i = 0; i < values.length; i++) {
            RadioButton radio = new RadioButton(this);
            radio.setText(labels[i]);
            radio.setTextColor(Color.rgb(242, 237, 225));
            radio.setButtonTintList(android.content.res.ColorStateList.valueOf(Color.rgb(205, 166, 119)));
            radio.setTag(values[i]);
            orientation.addView(radio);
            if (values[i].equals(current)) radio.setChecked(true);
        }
        orientation.setOnCheckedChangeListener((group, checkedId) -> {
            RadioButton selected = group.findViewById(checkedId);
            if (selected != null) {
                preferences.edit().putString("orientation", (String) selected.getTag()).apply();
                applyOrientation();
            }
        });
        panel.addView(orientation);

        panel.addView(heading("LAYOUT & READABILITY"));
        panel.addView(description("Adjust the live preview. Your choices are saved automatically."));
        addSlider(panel, "Overall UI scale", "uiScale", 70, 130, 100, "%");
        addSlider(panel, "Text size", "textScale", 80, 140, 100, "%");
        addSlider(panel, "Side inset", "edgeInset", 0, 40, 0, " dp");
        addSlider(panel, "Navigation bar size", "navScale", 70, 130, 100, "%");

        CheckBox outlines = new CheckBox(this);
        outlines.setText("Show debug outlines around every element");
        outlines.setTextColor(Color.rgb(242, 237, 225));
        outlines.setButtonTintList(android.content.res.ColorStateList.valueOf(Color.rgb(205, 166, 119)));
        outlines.setChecked(preferences.getBoolean("debugOutlines", false));
        outlines.setOnCheckedChangeListener((button, checked) -> {
            preferences.edit().putBoolean("debugOutlines", checked).apply();
            applyLayoutProfile();
        });
        panel.addView(heading("DIAGNOSTICS"));
        panel.addView(outlines);

        Button reset = actionButton("RESET ALL SETTINGS");
        reset.setOnClickListener(v -> {
            preferences.edit().clear().apply();
            saveAndApply();
            Toast.makeText(this, "Layout settings reset", Toast.LENGTH_SHORT).show();
            showLayoutEditor();
        });
        panel.addView(reset);

        Button export = actionButton("SAVE PROFILE & SHARE FILE");
        export.setOnClickListener(v -> exportProfile());
        panel.addView(export);

        Button importButton = actionButton("IMPORT A SAVED PROFILE");
        importButton.setOnClickListener(v -> {
            Intent pick = new Intent(Intent.ACTION_OPEN_DOCUMENT);
            pick.addCategory(Intent.CATEGORY_OPENABLE);
            pick.setType("application/json");
            startActivityForResult(pick, IMPORT_PROFILE);
        });
        panel.addView(importButton);

        ScrollView scroll = new ScrollView(this);
        scroll.setFillViewport(true);
        scroll.addView(panel);
        AlertDialog dialog = new AlertDialog.Builder(this)
                .setTitle("THE NEIGHBOURS · LAYOUT EDITOR")
                .setView(scroll)
                .setNegativeButton("CLOSE", (d, w) -> { })
                .create();
        dialog.show();
        dialog.setOnDismissListener(ignored -> setWebRuntimePauseReason("layout-editor", false));
        setWebRuntimePauseReason("layout-editor", true);
        dialog.show();
        dialog.getWindow().setLayout(
                Math.min(getResources().getDisplayMetrics().widthPixels - dp(28), dp(560)),
                Math.min(getResources().getDisplayMetrics().heightPixels - dp(40), dp(680)));
    }

    private Button actionButton(String label) {
        Button button = new Button(this);
        button.setText(label);
        button.setTextSize(11);
        button.setTextColor(Color.rgb(247, 241, 232));
        button.setBackgroundTintList(android.content.res.ColorStateList.valueOf(Color.rgb(75, 99, 77)));
        LinearLayout.LayoutParams params = new LinearLayout.LayoutParams(
                LinearLayout.LayoutParams.MATCH_PARENT, dp(48));
        params.topMargin = dp(9);
        button.setLayoutParams(params);
        return button;
    }

    private void exportProfile() {
        try {
            JSONObject json = profileJson();
            File directory = getExternalFilesDir(Environment.DIRECTORY_DOCUMENTS);
            if (directory == null) directory = getCacheDir();
            if (!directory.exists() && !directory.mkdirs()) throw new IOException("Cannot create profile folder");
            File file = new File(directory, "neighbours-layout-profile.json");
            try (FileOutputStream output = new FileOutputStream(file)) {
                output.write((json.toString(2) + "\n").getBytes(StandardCharsets.UTF_8));
            }
            Uri uri = FileProvider.getUriForFile(this,
                    getPackageName() + ".files", file);
            Intent share = new Intent(Intent.ACTION_SEND);
            share.setType("application/json");
            share.putExtra(Intent.EXTRA_SUBJECT, "THE NEIGHBOURS layout profile");
            share.putExtra(Intent.EXTRA_TEXT, "My saved THE NEIGHBOURS layout settings are attached.");
            share.putExtra(Intent.EXTRA_STREAM, uri);
            share.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
            startActivity(Intent.createChooser(share, "Send layout profile"));
        } catch (Exception error) {
            Toast.makeText(this, "Could not export profile: " + error.getMessage(),
                    Toast.LENGTH_LONG).show();
        }
    }

    private void importProfile(Uri uri) {
        try (java.io.InputStream input = getContentResolver().openInputStream(uri)) {
            if (input == null) throw new IOException("Cannot open profile");
            java.io.ByteArrayOutputStream bytes = new java.io.ByteArrayOutputStream();
            byte[] buffer = new byte[4096];
            int count;
            while ((count = input.read(buffer)) != -1) bytes.write(buffer, 0, count);
            JSONObject json = new JSONObject(bytes.toString(StandardCharsets.UTF_8.name()));
            if (!"the-neighbours-layout-profile".equals(json.optString("format"))
                    || json.optInt("version", 0) != 1) {
                throw new IOException("This file is not a supported layout profile");
            }
            SharedPreferences.Editor edit = preferences.edit();
            String orientation = json.optString("orientation", "auto");
            if (!"auto".equals(orientation) && !"left".equals(orientation)
                    && !"right".equals(orientation)) orientation = "auto";
            edit.putString("orientation", orientation);
            edit.putInt("uiScale", clamp(json.optInt("uiScale", 100), 70, 130));
            edit.putInt("textScale", clamp(json.optInt("textScale", 100), 80, 140));
            edit.putInt("edgeInset", clamp(json.optInt("edgeInset", 0), 0, 40));
            edit.putInt("navScale", clamp(json.optInt("navScale", 100), 70, 130));
            edit.putBoolean("debugOutlines", json.optBoolean("debugOutlines", false));
            edit.putInt("editorX", clamp(json.optInt("editorX", 9200), 0, 10000));
            edit.putInt("editorY", clamp(json.optInt("editorY", 9000), 0, 10000));
            edit.apply();
            saveAndApply();
            Toast.makeText(this, "Layout profile imported and applied", Toast.LENGTH_LONG).show();
        } catch (Exception error) {
            Toast.makeText(this, "Could not import profile: " + error.getMessage(),
                    Toast.LENGTH_LONG).show();
        }
    }

    private int clamp(int value, int min, int max) {
        return Math.max(min, Math.min(max, value));
    }

    @Override
    protected void onActivityResult(int requestCode, int resultCode, Intent data) {
        super.onActivityResult(requestCode, resultCode, data);
        if (requestCode == IMPORT_PROFILE && resultCode == RESULT_OK
                && data != null && data.getData() != null) importProfile(data.getData());
    }

    private final class LayoutBridge {
        @JavascriptInterface public String getProfile() {
            try { return profileJson().toString(); }
            catch (JSONException error) { return "{}"; }
        }
    }

    @Override
    @SuppressWarnings("deprecation")
    public void onBackPressed() {
        if (android.os.Build.VERSION.SDK_INT < 33) dispatchBackToGame();
    }

    @Override protected void onPause() {
        setWebRuntimePauseReason("activity", true);
        if (webView != null) { webView.onPause(); webView.pauseTimers(); }
        super.onPause();
    }

    @Override protected void onResume() {
        super.onResume();
        hideSystemBars();
        if (webView != null) { webView.resumeTimers(); webView.onResume(); }
        setWebRuntimePauseReason("activity", false);
    }

    @Override protected void onDestroy() {
        if (android.os.Build.VERSION.SDK_INT >= 33 && backInvokedCallback != null) {
            getOnBackInvokedDispatcher().unregisterOnBackInvokedCallback(backInvokedCallback);
            backInvokedCallback = null;
        }
        if (webView != null) {
            webView.loadUrl("about:blank");
            webView.stopLoading();
            webView.setWebViewClient(null);
            webView.removeJavascriptInterface("NeighboursLayout");
            webView.destroy();
            webView = null;
        }
        super.onDestroy();
    }
}
