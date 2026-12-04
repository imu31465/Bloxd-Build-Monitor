export const id = 657;
export const ids = [657];
export const modules = {
  56540: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      installImageBitmapTextureLoader: () => Es
    });
    var fs = xs(43603),
      Bs = xs(56547),
      Gs = xs(5090);

    function Ys(ss, ds) {
      if ("string" === typeof ss) {
        const xs = (0, Gs.k)(ss);
        return xs ? new Blob([(0, Gs.d)(xs.base64)], {
          type: xs.mimeType || ds
        }) : null
      }
      return ss instanceof Blob ? ss : new Blob([ss], {
        type: ds
      })
    }
    const Xs = function(ss, ds, xs, fs) {
      let Gs, Xs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "",
        rs = arguments.length > 5 ? arguments[5] : void 0,
        Es = arguments.length > 6 ? arguments[6] : void 0;
      try {
        Gs = Ys(ss, Xs)
      } catch {
        Gs = null
      }
      return Gs ? (createImageBitmap(Gs, {
        premultiplyAlpha: "none",
        colorSpaceConversion: "none",
        ...rs
      }).then((ss => {
        ds(ss)
      }), (() => {
        (0, Bs.g)(ss, ds, xs, fs, Xs, rs, Es)
      })), null) : (0, Bs.g)(ss, ds, xs, fs, Xs, rs, Es)
    };
    let rs = "idle";

    function Es() {
      "idle" === rs && "function" === typeof createImageBitmap && (rs = "pending", async function() {
        const ss = document.createElement("canvas");
        ss.width = 1, ss.height = 2;
        const ds = ss.getContext("2d");
        if (!ds) throw new Error("2d context unavailable");
        ds.fillStyle = "#f00", ds.fillRect(0, 0, 1, 1), ds.fillStyle = "#0f0", ds.fillRect(0, 1, 1, 1);
        const xs = Ys(ss.toDataURL(), "");
        if (!xs) throw new Error("toDataURL did not produce a base64 data URL");
        const fs = await createImageBitmap(xs, {
          premultiplyAlpha: "none",
          colorSpaceConversion: "none",
          imageOrientation: "flipY"
        });
        ds.drawImage(fs, 0, 0);
        const Bs = ds.getImageData(0, 0, 1, 1).data;
        return Bs[1] > Bs[0]
      }().catch((() => (rs = "idle", !1))).then((ss => {
        "pending" === rs && (rs = "concluded"), ss && (fs.d.loadImage = Xs)
      })))
    }
  },
  56547: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => fs.h,
      g: () => fs.n
    });
    var fs = xs(43763);
    (0, fs.s)()
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);