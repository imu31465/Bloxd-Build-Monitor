export const id = 626;
export const ids = [626];
export const modules = {
  54464: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      installImageBitmapTextureLoader: () => vs
    });
    var Ts = fs(42277),
      ws = fs(54472),
      Ds = fs(4663);

    function Ks(ss, Qs) {
      if ("string" === typeof ss) {
        const fs = (0, Ds.i)(ss);
        return fs ? new Blob([(0, Ds.e)(fs.base64)], {
          type: fs.mimeType || Qs
        }) : null
      }
      return ss instanceof Blob ? ss : new Blob([ss], {
        type: Qs
      })
    }
    const ls = function(ss, Qs, fs, Ts) {
      let Ds, ls = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "",
        Fs = arguments.length > 5 ? arguments[5] : void 0,
        vs = arguments.length > 6 ? arguments[6] : void 0;
      try {
        Ds = Ks(ss, ls)
      } catch {
        Ds = null
      }
      return Ds ? (createImageBitmap(Ds, {
        premultiplyAlpha: "none",
        colorSpaceConversion: "none",
        ...Fs
      }).then((ss => {
        Qs(ss)
      }), (() => {
        (0, ws.e)(ss, Qs, fs, Ts, ls, Fs, vs)
      })), null) : (0, ws.e)(ss, Qs, fs, Ts, ls, Fs, vs)
    };
    let Fs = "idle";

    function vs() {
      "idle" === Fs && "function" === typeof createImageBitmap && (Fs = "pending", async function() {
        const ss = document.createElement("canvas");
        ss.width = 1, ss.height = 2;
        const Qs = ss.getContext("2d");
        if (!Qs) throw new Error("2d context unavailable");
        Qs.fillStyle = "#f00", Qs.fillRect(0, 0, 1, 1), Qs.fillStyle = "#0f0", Qs.fillRect(0, 1, 1, 1);
        const fs = Ks(ss.toDataURL(), "");
        if (!fs) throw new Error("toDataURL did not produce a base64 data URL");
        const Ts = await createImageBitmap(fs, {
          premultiplyAlpha: "none",
          colorSpaceConversion: "none",
          imageOrientation: "flipY"
        });
        Qs.drawImage(Ts, 0, 0);
        const ws = Qs.getImageData(0, 0, 1, 1).data;
        return ws[1] > ws[0]
      }().catch((() => (Fs = "idle", !1))).then((ss => {
        "pending" === Fs && (Fs = "concluded"), ss && (Ts.b.loadImage = ls)
      })))
    }
  },
  54472: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Ts.e,
      e: () => Ts.i
    });
    var Ts = fs(42441);
    (0, Ts.o)()
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);