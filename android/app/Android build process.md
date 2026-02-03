Android build process:


In the project  the path- android/app/build.gradle will hold the configuration of the application for different environment and different client configs.

The obj productFlavors will ensure the configuration needed for the each client

The obj buildTypes will ensure the build creation for each environment.

The object signingConfigs will ensure the configuration for the app singing and debug builds.

The secrets for the signing the app build, will be stored in gradle.properties.


Now, for us to build the application.
1. Ensure 