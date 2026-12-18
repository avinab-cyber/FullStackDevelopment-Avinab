const code = document.querySelector('textarea');
const output = document.querySelector('#output');
const baseStyle = `<style>
  body { font: 16px/1.5 system-ui; color:#051f20; padding:8px; overflow-wrap:anywhere; }
  input, select, button { font:inherit; max-width:100%; box-sizing:border-box; padding:5px; margin:4px 0; }
  label { display:block; margin-bottom:8px; }
  button { max-width:100%; background:#235347; color:white; border:0; padding:7px 12px; cursor:pointer; }
  button:disabled { opacity:.55; }
  table { border-collapse:collapse; }
  th, td { overflow-wrap:anywhere; border:1px solid #8eb69b; padding:6px; text-align:left; }
  a { color:#235347; }
</style>`;

function clearOutput() {
  output.hidden = true;
  output.removeAttribute('srcdoc');
}
const source = document.querySelector('details.source');

function runExample() {
  // Resolve local files inside the sandbox even when opened from a ZIP extraction.
  let preview = code.value.replaceAll('assets/palette.webp', resources['palette.webp']);
  for (const file of ['bootstrap.min.css', 'notice.css']) {
    const link = '<link rel="stylesheet" href="assets/' + file + '">';
    preview = preview.replaceAll(link, () => '<style>' + resources[file] + '</style>');
  }
  output.srcdoc = '<!doctype html><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="form-action &apos;none&apos;">' + baseStyle + preview;
  output.hidden = false;
  source.open = true;
}

document.querySelector('#run').onclick = runExample;
document.querySelector('#reset').onclick = function() {
  code.value = code.defaultValue;
  clearOutput();
};

runExample();
