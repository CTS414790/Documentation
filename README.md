SLC MaxLend React Native Mobile Application project.
# VERSION UPDATE FOR ANDROID & IOS, USE BELOW COMMOND (IF FASTLANE SETUP NOT YET DONE, PLEASE REFER FASTLANE README.MD FILE )
yarn bump-patch

# ANDROID BUILD PROCESS
# FOR DEBUG BUILD (MAXLEND APP)
# Use below commond to set env url's to debug build
1. run:android:debug

# below commond for debug build
2. cd android && ./gradlew clean
3. cd .. &&  from app main path : yarn android --variant maxlendDebug
4. cd android && ./gradlew installMaxlendQa  # --variant does not work

# Once build successfully done, please find below path for get Debug APK.
  /slc.react.maxlend/android/app/build/outputs/apk/maxlend/debug/app-maxlend-debug.apk

# FOR STAGING BUILD (MAXLEND APP)
# Use below commond to set env url's to staging build
1. run:android:staging
# below commond for staging build
2. cd android && ./gradlew clean
3. from android folder only use this commond ==>>  ./gradlew assemblemaxlendStaging

# Once build successfully done, please find below path for get Staging APK.
  /slc.react.maxlend/android/app/build/outputs/apk/maxlend/staging/app-maxlend-staging.apk

# FOR RELEASE BUILD (MAXLEND APP)
# Use below commond to set env url's to release build
1. run:android:release
# below commond for release build
2. cd android && ./gradlew clean
3. from android folder only use this commond ==>>  ./gradlew assemblemaxlendRelease

# below commond for Bundle build
2. cd android && ./gradlew clean
3. from android folder only use this commond ==>>  ./gradlew bundlemaxlendRelease

# Once build successfully done, please find below path for get release APK.
  /slc.react.maxlend/android/app/build/outputs/apk/maxlend/release/app-maxlend-release.apk
# below commond for LevelUp Debug app 
1. cd android && ./gradlew clean
2. from android folder only use this commond ==>> ./gradlew assemblelevelupDebug

# below commond for LevelUp staging app 
1. cd android && ./gradlew clean
2. from android folder only use this commond ==>> ./gradlew assemblelevelupStaging

# below commond for LevelUp Release app 
1. cd android && ./gradlew clean
2. from android folder only use this commond ==>> ./gradlew assemblelevelupRelease

# below commond for HelpFul Debug app 
1. cd android && ./gradlew clean
2. from android folder only use this commond ==>> ./gradlew assemblehelpfulDebug

# below commond for HelpFul staging app 
1. cd android && ./gradlew clean
2. from android folder only use this commond ==>> ./gradlew assemblehelpfulStaging

# below commond for HelpFul Release app 
1. cd android && ./gradlew clean
2. from android folder only use this commond ==>> ./gradlew assemblehelpfulRelease

# iOS BUILD PROCESS
# FOR DEBUG BUILD (MAXLEND Debug)
# Use below commond to set env url's to debug mode & build
1. run:ios:debug 

# FOR STAGING BUILD (MAXLEND Staging)
# Use below commond to set env url's to staging mode & build
1. run:ios:staging 

# FOR RELEASE BUILD (MAXLEND Release)
# Use below commond to set env url's to release mode & build
1. run:ios:release 

# Cobranded Code Structure links
https://blog.swmansion.com/build-and-publish-multiple-rn-apps-from-the-same-codebase-29bf3bc54f7f
https://blog.swmansion.com/build-and-publish-multiple-rn-apps-from-the-same-codebase-part-ii-815d0fffc222