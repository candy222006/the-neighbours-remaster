import org.gradle.api.tasks.Sync
plugins {
    id("com.android.application")
}
val generatedWebAssets = layout.buildDirectory.dir("generated/web-assets")
val webDist = rootProject.projectDir.parentFile.resolve("dist")
android {
    namespace = "com.candy222006.theneighbours"
    compileSdk = 35
    defaultConfig {
        applicationId = "com.candy222006.theneighbours"
        minSdk = 24
        targetSdk = 35
        versionCode = 1
        versionName = "0.3.0"
    }
    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }
    sourceSets.getByName("main").assets.srcDir(generatedWebAssets)
}
val copyWebAssets by tasks.registering(Sync::class) {
    from(webDist)
    into(generatedWebAssets.map { it.dir("www") })
    doFirst {
        if (!webDist.resolve("index.html").exists()) {
            throw GradleException("Web assets are missing. Run npm install and npm run build from the repository root first.")
        }
    }
}
tasks.named("preBuild").configure {
    dependsOn(copyWebAssets)
}
dependencies {
    implementation("androidx.core:core:1.15.0")
    implementation("androidx.webkit:webkit:1.12.1")
}
