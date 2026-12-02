/**
 * PyAz Akademiya — Brauzerdaxili Python İcra Mühiti (Pyodide + Skulpt)
 * HTTP/HTTPS üzərində Pyodide (tam CPython 3.12), file:// üzərində isə Skulpt işlədilir.
 */
window.PyRunner = (function () {
  let pyodideInstance = null;
  let skulptLoaded = false;
  let activeEngine = null; // 'pyodide' | 'skulpt'
  let initPromise = null;

  const PYODIDE_URL = 'https://cdn.jsdelivr.net/pyodide/v0.26.4/full/pyodide.js';
  const SKULPT_CORE_URL = 'https://cdn.jsdelivr.net/npm/skulpt@1.2.0/dist/skulpt.min.js';
  const SKULPT_STD_URL = 'https://cdn.jsdelivr.net/npm/skulpt@1.2.0/dist/skulpt-stdlib.js';

  function setEngineStatus(state, text) {
    const dot = document.getElementById('engineDot');
    const label = document.getElementById('engineStatusText');
    if (dot) {
      dot.className = 'status-dot ' + state;
    }
    if (label) {
      label.textContent = text;
    }
  }

  function loadScript(src) {
    return new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = src;
      s.async = true;
      s.onload = () => resolve();
      s.onerror = () => reject(new Error('Skript yüklənə bilmədi: ' + src));
      document.head.appendChild(s);
    });
  }

  async function init() {
    if (initPromise) return initPromise;

    initPromise = (async () => {
      const isFileProtocol = window.location.protocol === 'file:';

      if (!isFileProtocol) {
        try {
          setEngineStatus('loading', 'Python (Pyodide) yüklənir...');
          await loadScript(PYODIDE_URL);
          pyodideInstance = await window.loadPyodide();
          activeEngine = 'pyodide';
          setEngineStatus('ready', 'Python 3.12 (Pyodide) hazırdır');
          return activeEngine;
        } catch (err) {
          console.warn('Pyodide yüklənmədi, Skulpt mühitinə keçilir:', err);
        }
      }

      try {
        setEngineStatus('loading', 'Python (Skulpt) yüklənir...');
        await loadScript(SKULPT_CORE_URL);
        await loadScript(SKULPT_STD_URL);
        skulptLoaded = true;
        activeEngine = 'skulpt';
        setEngineStatus('ready', 'Python 3 (Skulpt) hazırdır');
        return activeEngine;
      } catch (err) {
        setEngineStatus('error', 'Python mühiti yüklənmədi');
        throw err;
      }
    })();

    return initPromise;
  }

  function translateErrorToAzerbaijani(errorText) {
    if (!errorText) return '';
    if (errorText.includes('SyntaxError')) {
      return 'Sintaksis xətası: Qoşa nöqtə (:), mötərizə və ya dırnaq işarələrini yoxlayın.';
    }
    if (errorText.includes('IndentationError')) {
      return 'Boşluq (abzas) xətası: if, for, while və ya def bloklarından sonra 4 boşluq buraxılmalıdır.';
    }
    if (errorText.includes('NameError')) {
      return 'Ad xətası: Dəyişən və ya funksiya adı təyin olunmayıb və ya səhv yazılıb.';
    }
    if (errorText.includes('TypeError')) {
      return 'Tip xətası: Uyğunsuz məlumat tipləri (məsələn, sətir ilə ədəd toplanıb) istifadə olunub.';
    }
    if (errorText.includes('ValueError')) {
      return 'Dəyər xətası: Məsələn, ədədə çevrilə bilməyən mətn int() funksiyasına verilib.';
    }
    if (errorText.includes('ZeroDivisionError')) {
      return 'Sıfıra bölmə xətası: Riyaziyyatda olduğu kimi Python-da da 0-a bölmək olmaz.';
    }
    if (errorText.includes('IndexError')) {
      return 'İndeks xətası: Siyahı və ya sətirdə mövcud olmayan indeksə müraciət olunub.';
    }
    if (errorText.includes('EOFError')) {
      return 'Giriş xətası: input() funksiyası üçün kifayət qədər giriş dəyəri daxil edilməyib.';
    }
    return '';
  }

  async function runPyodide(code, stdinText) {
    const lines = (stdinText || '').split(/\r?\n/);
    let lineIdx = 0;
    let output = '';

    window.__pyaz_input = function (promptText) {
      if (lineIdx < lines.length && !(lines.length === 1 && lines[0] === '')) {
        const val = lines[lineIdx++];
        output += (promptText ? String(promptText) : '') + val + '\n';
        return val;
      }
      const entered = window.prompt(promptText || 'Dəyər daxil edin:');
      if (entered === null) {
        throw new Error('Giriş istifadəçi tərəfindən ləğv edildi.');
      }
      output += (promptText ? String(promptText) : '') + entered + '\n';
      return entered;
    };

    pyodideInstance.setStdout({
      batched: (msg) => {
        output += msg + '\n';
      }
    });
    pyodideInstance.setStderr({
      batched: (msg) => {
        output += msg + '\n';
      }
    });

    const preamble = `
import builtins, js
def _pyaz_input(prompt=""):
    return js.__pyaz_input(str(prompt))
builtins.input = _pyaz_input
`;
    try {
      await pyodideInstance.runPythonAsync(preamble + '\n' + code);
      return { ok: true, output: output.trimEnd(), error: '', hint: '' };
    } catch (err) {
      const errMsg = String(err.message || err);
      return {
        ok: false,
        output: output.trimEnd(),
        error: errMsg,
        hint: translateErrorToAzerbaijani(errMsg)
      };
    }
  }

  function runSkulpt(code, stdinText) {
    return new Promise((resolve) => {
      const lines = (stdinText || '').split(/\r?\n/);
      let lineIdx = 0;
      let output = '';

      window.Sk.configure({
        output: (text) => {
          output += text;
        },
        read: (filename) => {
          if (window.Sk.builtinFiles === undefined || window.Sk.builtinFiles['files'][filename] === undefined) {
            throw new Error("Fayl tapılmadı: '" + filename + "'");
          }
          return window.Sk.builtinFiles['files'][filename];
        },
        inputfun: (promptText) => {
          if (lineIdx < lines.length && !(lines.length === 1 && lines[0] === '')) {
            const val = lines[lineIdx++];
            output += (promptText ? String(promptText) : '') + val + '\n';
            return val;
          }
          const entered = window.prompt(promptText || 'Dəyər daxil edin:');
          const safe = entered === null ? '' : entered;
          output += (promptText ? String(promptText) : '') + safe + '\n';
          return safe;
        },
        inputfunTakesPrompt: true,
        __future__: window.Sk.python3
      });

      const promise = window.Sk.misceval.asyncToPromise(() =>
        window.Sk.importMainWithBody('<stdin>', false, code, true)
      );

      promise.then(
        () => {
          resolve({ ok: true, output: output.trimEnd(), error: '', hint: '' });
        },
        (err) => {
          const errMsg = err.toString();
          resolve({
            ok: false,
            output: output.trimEnd(),
            error: errMsg,
            hint: translateErrorToAzerbaijani(errMsg)
          });
        }
      );
    });
  }

  async function run(code, stdinText = '') {
    try {
      await init();
    } catch (e) {
      return {
        ok: false,
        output: '',
        error: 'Python icra mühiti internet bağlantısı olmadıqda və ya CDN bloklandıqda yüklənə bilmədi.',
        hint: 'İnternet bağlantınızı yoxlayın və səhifəni yeniləyin.'
      };
    }

    if (activeEngine === 'pyodide') {
      return await runPyodide(code, stdinText);
    }
    return await runSkulpt(code, stdinText);
  }

  return {
    init,
    run,
    getEngineName: () => activeEngine
  };
})();
