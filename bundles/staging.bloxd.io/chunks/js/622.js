export const id = 622;
export const ids = [622];
export const modules = {
  54216: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      installImageBitmapTextureLoader: () => FJ
    });
    var eJ = cJ(41830),
      sJ = cJ(54218),
      nJ = cJ(4517);

    function WJ(JJ, ZJ) {
      if ("string" === typeof JJ) {
        const cJ = (0, nJ.i)(JJ);
        return cJ ? new Blob([(0, nJ.d)(cJ.base64)], {
          type: cJ.mimeType || ZJ
        }) : null
      }
      return JJ instanceof Blob ? JJ : new Blob([JJ], {
        type: ZJ
      })
    }
    const PJ = function(JJ, ZJ, cJ, eJ) {
      let nJ, PJ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "",
        xJ = arguments.length > 5 ? arguments[5] : void 0,
        FJ = arguments.length > 6 ? arguments[6] : void 0;
      try {
        nJ = WJ(JJ, PJ)
      } catch {
        nJ = null
      }
      return nJ ? (createImageBitmap(nJ, {
        premultiplyAlpha: "none",
        colorSpaceConversion: "none",
        ...xJ
      }).then((JJ => {
        ZJ(JJ)
      }), (() => {
        (0, sJ.h)(JJ, ZJ, cJ, eJ, PJ, xJ, FJ)
      })), null) : (0, sJ.h)(JJ, ZJ, cJ, eJ, PJ, xJ, FJ)
    };
    let xJ = "idle";

    function FJ() {
      "idle" === xJ && "function" === typeof createImageBitmap && (xJ = "pending", async function() {
        const JJ = document.createElement("canvas");
        JJ.width = 1, JJ.height = 2;
        const ZJ = JJ.getContext("2d");
        if (!ZJ) throw new Error("2d context unavailable");
        ZJ.fillStyle = "#f00", ZJ.fillRect(0, 0, 1, 1), ZJ.fillStyle = "#0f0", ZJ.fillRect(0, 1, 1, 1);
        const cJ = WJ(JJ.toDataURL(), "");
        if (!cJ) throw new Error("toDataURL did not produce a base64 data URL");
        const eJ = await createImageBitmap(cJ, {
          premultiplyAlpha: "none",
          colorSpaceConversion: "none",
          imageOrientation: "flipY"
        });
        ZJ.drawImage(eJ, 0, 0);
        const sJ = ZJ.getImageData(0, 0, 1, 1).data;
        return sJ[1] > sJ[0]
      }().catch((() => (xJ = "idle", !1))).then((JJ => {
        "pending" === xJ && (xJ = "concluded"), JJ && (eJ.e.loadImage = PJ)
      })))
    }
  },
  54218: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => eJ.g,
      h: () => eJ.r
    });
    var eJ = cJ(41988);
    (0, eJ.v)()
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);