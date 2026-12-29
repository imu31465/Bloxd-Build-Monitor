export const id = 361;
export const ids = [361];
export const modules = {
  55323: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      fetchAndDecode: () => ik,
      gunzipped: () => wk,
      moduleBuild: () => Tk,
      reportDataLoadFailureLater: () => Gk
    });
    var Xk = Ck(438);
    const Sk = "[bloxd-wasm-client]";

    function Tk(kk) {
      const ek = {
        wasm: "unknown",
        client: String(Xk.b)
      };
      try {
        var Ck;
        ek.wasm = null !== (Ck = null === kk || void 0 === kk ? void 0 : kk.eu()) && void 0 !== Ck ? Ck : ek.wasm
      } catch {}
      return ek
    }
    async function wk(kk) {
      if (kk.length < 2 || 31 !== kk[0] || 139 !== kk[1]) return kk;
      if ("undefined" === typeof DecompressionStream) {
        const {
          ungzip: ek
        } = await Ck.e(332).then((() => Ck(43370)));
        return ek(kk)
      }
      const ek = new Blob([kk]).stream().pipeThrough(new DecompressionStream("gzip"));
      return new Uint8Array(await new Response(ek).arrayBuffer())
    }
    async function ik(kk, ek) {
      let Ck;
      try {
        Ck = await kk()
      } catch (Xk) {
        return {
          stage: "fetch",
          error: Xk
        }
      }
      try {
        return ek(Ck) ? null : {
          stage: "decode",
          error: null
        }
      } catch (Xk) {
        return {
          stage: "decode",
          error: Xk
        }
      }
    }

    function Gk(kk, ek, Xk, Tk) {
      Promise.all([Ck.e(106), Ck.e(308), Ck.e(152), Ck.e(172)]).then((() => Ck(42520))).then((Ck => {
        let {
          reportDataLoadFailure: Sk
        } = Ck;
        Sk(kk, ek, Xk, Tk)
      }), (ek => {
        console.warn(`${Sk} ${kk} didn't load, and the report couldn't be sent`, Xk.error, ek)
      }))
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);