export const id = 410;
export const ids = [410];
export const modules = {
  66141: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      installImageBitmapTextureLoader: () => yk
    });
    var rk = jk(43212),
      Yk = jk(43385);
    (0, Yk.r)();
    var Qk = jk(6239);

    function wk(kk, Rk) {
      if ("string" === typeof kk) {
        const jk = (0, Qk.o)(kk);
        return jk ? new Blob([(0, Qk.d)(jk.base64)], {
          type: jk.mimeType || Rk
        }) : null
      }
      return kk instanceof Blob ? kk : new Blob([kk], {
        type: Rk
      })
    }
    const Tk = function(kk, Rk, jk, rk) {
      let Qk, Tk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "",
        ck = arguments.length > 5 ? arguments[5] : void 0,
        yk = arguments.length > 6 ? arguments[6] : void 0;
      try {
        Qk = wk(kk, Tk)
      } catch {
        Qk = null
      }
      return Qk ? (createImageBitmap(Qk, {
        premultiplyAlpha: "none",
        colorSpaceConversion: "none",
        ...ck
      }).then((kk => {
        Rk(kk)
      }), (() => {
        (0, Yk.m)(kk, Rk, jk, rk, Tk, ck, yk)
      })), null) : (0, Yk.m)(kk, Rk, jk, rk, Tk, ck, yk)
    };
    let ck = "idle";

    function yk() {
      "idle" === ck && "function" === typeof createImageBitmap && (ck = "pending", async function() {
        const kk = document.createElement("canvas");
        kk.width = 1, kk.height = 2;
        const Rk = kk.getContext("2d");
        if (!Rk) throw new Error("2d context unavailable");
        Rk.fillStyle = "#f00", Rk.fillRect(0, 0, 1, 1), Rk.fillStyle = "#0f0", Rk.fillRect(0, 1, 1, 1);
        const jk = wk(kk.toDataURL(), "");
        if (!jk) throw new Error("toDataURL did not produce a base64 data URL");
        const rk = await createImageBitmap(jk, {
          premultiplyAlpha: "none",
          colorSpaceConversion: "none",
          imageOrientation: "flipY"
        });
        Rk.drawImage(rk, 0, 0);
        const Yk = Rk.getImageData(0, 0, 1, 1).data;
        return Yk[1] > Yk[0]
      }().catch((() => (ck = "idle", !1))).then((kk => {
        "pending" === ck && (ck = "concluded"), kk && (rk.e.loadImage = Tk)
      })))
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);