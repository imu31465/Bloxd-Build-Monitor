export const id = 656;
export const ids = [656];
export const modules = {
  56554: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      installImageBitmapTextureLoader: () => Fs
    });
    var Ps = qs(43404),
      as = qs(56562),
      Ys = qs(5046);

    function bs(ss, Ms) {
      if ("string" === typeof ss) {
        const qs = (0, Ys.i)(ss);
        return qs ? new Blob([(0, Ys.c)(qs.base64)], {
          type: qs.mimeType || Ms
        }) : null
      }
      return ss instanceof Blob ? ss : new Blob([ss], {
        type: Ms
      })
    }
    const gs = function(ss, Ms, qs, Ps) {
      let Ys, gs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "",
        vs = arguments.length > 5 ? arguments[5] : void 0,
        Fs = arguments.length > 6 ? arguments[6] : void 0;
      try {
        Ys = bs(ss, gs)
      } catch {
        Ys = null
      }
      return Ys ? (createImageBitmap(Ys, {
        premultiplyAlpha: "none",
        colorSpaceConversion: "none",
        ...vs
      }).then((ss => {
        Ms(ss)
      }), (() => {
        (0, as.e)(ss, Ms, qs, Ps, gs, vs, Fs)
      })), null) : (0, as.e)(ss, Ms, qs, Ps, gs, vs, Fs)
    };
    let vs = "idle";

    function Fs() {
      "idle" === vs && "function" === typeof createImageBitmap && (vs = "pending", async function() {
        const ss = document.createElement("canvas");
        ss.width = 1, ss.height = 2;
        const Ms = ss.getContext("2d");
        if (!Ms) throw new Error("2d context unavailable");
        Ms.fillStyle = "#f00", Ms.fillRect(0, 0, 1, 1), Ms.fillStyle = "#0f0", Ms.fillRect(0, 1, 1, 1);
        const qs = bs(ss.toDataURL(), "");
        if (!qs) throw new Error("toDataURL did not produce a base64 data URL");
        const Ps = await createImageBitmap(qs, {
          premultiplyAlpha: "none",
          colorSpaceConversion: "none",
          imageOrientation: "flipY"
        });
        Ms.drawImage(Ps, 0, 0);
        const as = Ms.getImageData(0, 0, 1, 1).data;
        return as[1] > as[0]
      }().catch((() => (vs = "idle", !1))).then((ss => {
        "pending" === vs && (vs = "concluded"), ss && (Ps.c.loadImage = gs)
      })))
    }
  },
  56562: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => Ps.i,
      e: () => Ps.p
    });
    var Ps = qs(43580);
    (0, Ps.v)()
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);