export const id = 363;
export const ids = [363];
export const modules = {
  64073: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      installImageBitmapTextureLoader: () => df
    });
    var bf = If(41219),
      ef = If(41397);
    (0, ef.v)();
    var Lf = If(5509);

    function nf(ff, tf) {
      if ("string" === typeof ff) {
        const If = (0, Lf.k)(ff);
        return If ? new Blob([(0, Lf.e)(If.base64)], {
          type: If.mimeType || tf
        }) : null
      }
      return ff instanceof Blob ? ff : new Blob([ff], {
        type: tf
      })
    }
    const Ef = function(ff, tf, If, bf) {
      let Lf, Ef = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "",
        af = arguments.length > 5 ? arguments[5] : void 0,
        df = arguments.length > 6 ? arguments[6] : void 0;
      try {
        Lf = nf(ff, Ef)
      } catch {
        Lf = null
      }
      return Lf ? (createImageBitmap(Lf, {
        premultiplyAlpha: "none",
        colorSpaceConversion: "none",
        ...af
      }).then((ff => {
        tf(ff)
      }), (() => {
        (0, ef.r)(ff, tf, If, bf, Ef, af, df)
      })), null) : (0, ef.r)(ff, tf, If, bf, Ef, af, df)
    };
    let af = "idle";

    function df() {
      "idle" === af && "function" === typeof createImageBitmap && (af = "pending", async function() {
        const ff = document.createElement("canvas");
        ff.width = 1, ff.height = 2;
        const tf = ff.getContext("2d");
        if (!tf) throw new Error("2d context unavailable");
        tf.fillStyle = "#f00", tf.fillRect(0, 0, 1, 1), tf.fillStyle = "#0f0", tf.fillRect(0, 1, 1, 1);
        const If = nf(ff.toDataURL(), "");
        if (!If) throw new Error("toDataURL did not produce a base64 data URL");
        const bf = await createImageBitmap(If, {
          premultiplyAlpha: "none",
          colorSpaceConversion: "none",
          imageOrientation: "flipY"
        });
        tf.drawImage(bf, 0, 0);
        const ef = tf.getImageData(0, 0, 1, 1).data;
        return ef[1] > ef[0]
      }().catch((() => (af = "idle", !1))).then((ff => {
        "pending" === af && (af = "concluded"), ff && (bf.d.loadImage = Ef)
      })))
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);