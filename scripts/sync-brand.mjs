import { cp, mkdir, readFile, writeFile, access } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const kit = join(root, 'threadAxe-brand-kit');
const allowed = ['storefront', 'admin'];
const arg = process.argv[2];
if (arg && arg !== '--check' && !allowed.includes(arg)) throw new Error('Expected storefront, admin or --check');
const selected = allowed.includes(arg) ? [arg] : allowed;
const tokens = await readFile(join(kit, 'development', 'tokens.css'), 'utf8');
const fonts = await readFile(join(kit, 'development', 'local-fonts.css'), 'utf8');
for (const path of ['assets/logos/threadaxe-horizontal-black.svg', 'assets/logos/threadaxe-horizontal-white.svg', 'assets/icons/favicon.svg', 'assets/fonts/inter/Inter_400Regular.ttf', 'assets/fonts/space-grotesk/SpaceGrotesk_700Bold.ttf']) {
  await access(join(kit, path));
}
if (arg === '--check') {
  console.log('Canonical brand kit assets and tokens are present.');
} else {
  for (const app of selected) {
    const dest = join(root, 'apps', app, 'public', 'brand');
    await mkdir(dest, { recursive: true });
    for (const folder of ['logos', 'icons', 'social', 'fonts']) {
      await cp(join(kit, 'assets', folder), join(dest, folder), { recursive: true, force: true });
    }
    // Do not edit generated copies; edit the canonical kit only after approval.
    await writeFile(join(root, 'apps', app, 'app', 'brand.generated.css'), '/* Generated from threadAxe-brand-kit. Do not edit. */\n' + tokens + '\n' + fonts);
    console.log('Brand assets synced: ' + app);
  }
}
