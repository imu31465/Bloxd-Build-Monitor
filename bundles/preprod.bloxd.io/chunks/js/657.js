export const id = 657;
export const ids = [657];
export const modules = {
  56530: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      installImageBitmapTextureLoader: () => OI
    });
    var WI = sI(43512),
      QI = sI(56532),
      TI = sI(5149);

    function eI(II, RI) {
      if ("string" === typeof II) {
        const sI = (0, TI.k)(II);
        return sI ? new Blob([(0, TI.b)(sI.base64)], {
          type: sI.mimeType || RI
        }) : null
      }
      return II instanceof Blob ? II : new Blob([II], {
        type: RI
      })
    }
    const gI = function(II, RI, sI, WI) {
      let TI, gI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "",
        MI = arguments.length > 5 ? arguments[5] : void 0,
        OI = arguments.length > 6 ? arguments[6] : void 0;
      try {
        TI = eI(II, gI)
      } catch {
        TI = null
      }
      return TI ? (createImageBitmap(TI, {
        premultiplyAlpha: "none",
        colorSpaceConversion: "none",
        ...MI
      }).then((II => {
        RI(II)
      }), (() => {
        (0, QI.e)(II, RI, sI, WI, gI, MI, OI)
      })), null) : (0, QI.e)(II, RI, sI, WI, gI, MI, OI)
    };
    let MI = "idle";

    function OI() {
      "idle" === MI && "function" === typeof createImageBitmap && (MI = "pending", async function() {
        const II = document.createElement("canvas");
        II.width = 1, II.height = 2;
        const RI = II.getContext("2d");
        if (!RI) throw new Error("2d context unavailable");
        RI.fillStyle = "#f00", RI.fillRect(0, 0, 1, 1), RI.fillStyle = "#0f0", RI.fillRect(0, 1, 1, 1);
        const sI = eI(II.toDataURL(), "");
        if (!sI) throw new Error("toDataURL did not produce a base64 data URL");
        const WI = await createImageBitmap(sI, {
          premultiplyAlpha: "none",
          colorSpaceConversion: "none",
          imageOrientation: "flipY"
        });
        RI.drawImage(WI, 0, 0);
        const QI = RI.getImageData(0, 0, 1, 1).data;
        return QI[1] > QI[0]
      }().catch((() => (MI = "idle", !1))).then((II => {
        "pending" === MI && (MI = "concluded"), II && (WI.b.loadImage = gI)
      })))
    }
  },
  56532: (II, RI, sI) => {
    sI.d(RI, {
      b: () => WI.h,
      e: () => WI.l
    });
    var WI = sI(43673);
    (0, WI.r)()
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);