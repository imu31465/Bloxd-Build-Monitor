export const id = 410;
export const ids = [410];
export const modules = {
  66195: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      installImageBitmapTextureLoader: () => Lw
    });
    var Fw = Uw(42958),
      Dw = Uw(43155);
    (0, Dw.t)();
    var uw = Uw(6114);

    function jw(ww, Pw) {
      if ("string" === typeof ww) {
        const Uw = (0, uw.k)(ww);
        return Uw ? new Blob([(0, uw.d)(Uw.base64)], {
          type: Uw.mimeType || Pw
        }) : null
      }
      return ww instanceof Blob ? ww : new Blob([ww], {
        type: Pw
      })
    }
    const pw = function(ww, Pw, Uw, Fw) {
      let uw, pw = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "",
        ow = arguments.length > 5 ? arguments[5] : void 0,
        Lw = arguments.length > 6 ? arguments[6] : void 0;
      try {
        uw = jw(ww, pw)
      } catch {
        uw = null
      }
      return uw ? (createImageBitmap(uw, {
        premultiplyAlpha: "none",
        colorSpaceConversion: "none",
        ...ow
      }).then((ww => {
        Pw(ww)
      }), (() => {
        (0, Dw.l)(ww, Pw, Uw, Fw, pw, ow, Lw)
      })), null) : (0, Dw.l)(ww, Pw, Uw, Fw, pw, ow, Lw)
    };
    let ow = "idle";

    function Lw() {
      "idle" === ow && "function" === typeof createImageBitmap && (ow = "pending", async function() {
        const ww = document.createElement("canvas");
        ww.width = 1, ww.height = 2;
        const Pw = ww.getContext("2d");
        if (!Pw) throw new Error("2d context unavailable");
        Pw.fillStyle = "#f00", Pw.fillRect(0, 0, 1, 1), Pw.fillStyle = "#0f0", Pw.fillRect(0, 1, 1, 1);
        const Uw = jw(ww.toDataURL(), "");
        if (!Uw) throw new Error("toDataURL did not produce a base64 data URL");
        const Fw = await createImageBitmap(Uw, {
          premultiplyAlpha: "none",
          colorSpaceConversion: "none",
          imageOrientation: "flipY"
        });
        Pw.drawImage(Fw, 0, 0);
        const Dw = Pw.getImageData(0, 0, 1, 1).data;
        return Dw[1] > Dw[0]
      }().catch((() => (ow = "idle", !1))).then((ww => {
        "pending" === ow && (ow = "concluded"), ww && (Fw.d.loadImage = pw)
      })))
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);