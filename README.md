# 🦊 Fox Faces for X

**Give your timeline a cast of characters.** Right-click a profile picture, choose a new face, and see it wherever Fox Faces recognizes that handle. The account keeps its original picture. Your browser gets the wolf.

<p align="center">
<a href="avatars/wolf.png"><img src="avatars/wolf.png" width="29%" alt="Gray wolf in a green jacket"></a>
<a href="avatars/fox.png"><img src="avatars/fox.png" width="29%" alt="Red fox with turquoise eyes"></a>
<a href="avatars/collie.png"><img src="avatars/collie.png" width="29%" alt="Border collie with one floppy ear"></a>
</p>

**Firefox desktop · v1.0 · Made by [@MoFoxxies](https://x.com/MoFoxxies)**

## Install with Violentmonkey

1. Install [Violentmonkey for Firefox](https://addons.mozilla.org/en-US/firefox/addon/violentmonkey/).
2. Open [FoxFaces.user.js](FoxFaces.user.js) on GitHub and click **Raw**. Review the script and confirm installation.
3. If you see plain text, copy the entire script. Open Violentmonkey, click **+**, replace the starter code with the script and save.
4. Reload [X](https://x.com). Right-click an avatar and check the handle above **Choose picture**.

## Pick a face

Save one of the three AI-generated portraits above or use your own PNG, JPEG, WebP or GIF up to 20 MB. Fox Faces center-crops it to a static 384 × 384 JPEG. Transparent areas turn white.

Right-click again to **Restore original**. Hold **Shift** while right-clicking for Firefox’s usual menu. Press **Esc** to dismiss the picker.

## Privacy and limits

Fox Faces stores a cropped image under the lowercase handle in userscript or extension storage. It makes no network requests and sends no notifications. The original images can still load from X. Screenshots and screen shares show your replacements.

Changes apply across X logins in the same browser profile. If a handle changes owners, the replacement follows the handle. Check the username before replying. X layout changes can break detection.

If the menu is missing, check that the script is enabled on x.com, refresh, and try a timeline post. Keep only one version active. Disable the script and reload to hide all replacements.

## Development

Edit `extension/faces.js` and run `node build.mjs` from the repository root to rebuild the userscript. Run `node test.mjs` for simulated avatar tests. No npm packages are required.

To try the unsigned Firefox build, disable the userscript, open `about:debugging#/runtime/this-firefox`, choose **Load Temporary Add-on** and select `extension/manifest.json`. Reload X. Firefox removes this build on restart. The two builds have separate storage.

Before releasing, try changing a picture, scrolling to another post by the same author, refreshing, and restoring the original. For bugs, include Firefox version, installation method and where the avatar appeared. Please redact personal details.
