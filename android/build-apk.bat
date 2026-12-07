@echo off
set "JAVA_HOME=C:\Users\User\.antigravity-ide\extensions\redhat.java-1.55.0-win32-x64\jre\21.0.11-win32-x86_64"
set "PATH=%JAVA_HOME%\bin;%PATH%"
echo JAVA_HOME set to: %JAVA_HOME%
java -version
cd /d "c:\Users\User\Desktop\freshcart-grocery\android"
call gradlew.bat assembleDebug
