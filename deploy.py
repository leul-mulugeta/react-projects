import os
import shutil
import subprocess

# --- Configuration ---
# The name of the folder for the final build output
DIST_FOLDER = "dist"
# The folders containing your React projects
PROJECT_FOLDERS = ["calculator", "drum-machine", "markdown-previewer", "pomodoro-timer", "quote-machine"]
# --- End Configuration ---

# Get the absolute path of the root directory
root_dir = os.getcwd()

print("🧹 Cleaning up old dist folder...")
if os.path.exists(DIST_FOLDER):
    shutil.rmtree(DIST_FOLDER)

print("✨ Creating fresh dist folder...")
os.makedirs(DIST_FOLDER)

# Build each project
for project in PROJECT_FOLDERS:
    project_path = os.path.join(root_dir, project)
    if not os.path.isdir(project_path):
        print(f"⚠️ Warning: Project folder '{project}' not found. Skipping.")
        continue

    print(f"\n📦 Building '{project}'...")
    # Note: 'shell=True' is often needed on Windows to find npm
    subprocess.run("npm install", check=True, cwd=project_path, shell=True)
    subprocess.run("npm run build", check=True, cwd=project_path, shell=True)

    # Move the built project into the main dist folder
    built_project_path = os.path.join(project_path, "dist")
    destination_path = os.path.join(root_dir, DIST_FOLDER, project)

    print(f"🚚 Moving build files for '{project}'...")
    shutil.move(built_project_path, destination_path)

# Copy the main landing page
print("\n🏠 Copying root index.html...")
shutil.copy("index.html", DIST_FOLDER)

print("\n✅ Build process complete! Ready to deploy.")