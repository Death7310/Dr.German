// macOS only: give the app an ad-hoc signature. Without any signature, Apple-silicon Macs refuse to
// start it at all. This is NOT a Developer ID signature: macOS will still ask the user to confirm
// the first launch (see README, "Installing").
const { execFileSync } = require('node:child_process')
const path = require('node:path')

exports.default = async function afterPack(context) {
  if (context.electronPlatformName !== 'darwin') return
  const appPath = path.join(context.appOutDir, `${context.packager.appInfo.productFilename}.app`)
  execFileSync('codesign', ['--force', '--deep', '--sign', '-', appPath], { stdio: 'inherit' })
  console.log('ad-hoc signed ' + appPath)
}
