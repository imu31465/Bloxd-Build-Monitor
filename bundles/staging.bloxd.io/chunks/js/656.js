export const id = 656;
export const ids = [656];
export const modules = {
  56530: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      installImageBitmapTextureLoader: () => hs
    });
    var ks = ts(43463),
      os = ts(56536),
      Es = ts(5144);

    function Ps(ss, Cs) {
      if ("string" === typeof ss) {
        const ts = (0, Es.l)(ss);
        return ts ? new Blob([(0, Es.b)(ts.base64)], {
          type: ts.mimeType || Cs
        }) : null
      }
      return ss instanceof Blob ? ss : new Blob([ss], {
        type: Cs
      })
    }
    const Os = function(ss, Cs, ts, ks) {
      let Es, Os = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "",
        zs = arguments.length > 5 ? arguments[5] : void 0,
        hs = arguments.length > 6 ? arguments[6] : void 0;
      try {
        Es = Ps(ss, Os)
      } catch {
        Es = null
      }
      return Es ? (createImageBitmap(Es, {
        premultiplyAlpha: "none",
        colorSpaceConversion: "none",
        ...zs
      }).then((ss => {
        Cs(ss)
      }), (() => {
        (0, os.c)(ss, Cs, ts, ks, Os, zs, hs)
      })), null) : (0, os.c)(ss, Cs, ts, ks, Os, zs, hs)
    };
    let zs = "idle";

    function hs() {
      "idle" === zs && "function" === typeof createImageBitmap && (zs = "pending", async function() {
        const ss = document.createElement("canvas");
        ss.width = 1, ss.height = 2;
        const Cs = ss.getContext("2d");
        if (!Cs) throw new Error("2d context unavailable");
        Cs.fillStyle = "#f00", Cs.fillRect(0, 0, 1, 1), Cs.fillStyle = "#0f0", Cs.fillRect(0, 1, 1, 1);
        const ts = Ps(ss.toDataURL(), "");
        if (!ts) throw new Error("toDataURL did not produce a base64 data URL");
        const ks = await createImageBitmap(ts, {
          premultiplyAlpha: "none",
          colorSpaceConversion: "none",
          imageOrientation: "flipY"
        });
        Cs.drawImage(ks, 0, 0);
        const os = Cs.getImageData(0, 0, 1, 1).data;
        return os[1] > os[0]
      }().catch((() => (zs = "idle", !1))).then((ss => {
        "pending" === zs && (zs = "concluded"), ss && (ks.b.loadImage = Os)
      })))
    }
  },
  56536: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => ks.j,
      c: () => ks.q
    });
    var ks = ts(43632);
    (0, ks.u)()
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);