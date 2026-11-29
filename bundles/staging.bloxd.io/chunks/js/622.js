export const id = 622;
export const ids = [622];
export const modules = {
  54014: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      installImageBitmapTextureLoader: () => LX
    });
    var fX = CX(41854),
      aX = CX(54019),
      nX = CX(4433);

    function AX(XX, RX) {
      if ("string" === typeof XX) {
        const CX = (0, nX.h)(XX);
        return CX ? new Blob([(0, nX.b)(CX.base64)], {
          type: CX.mimeType || RX
        }) : null
      }
      return XX instanceof Blob ? XX : new Blob([XX], {
        type: RX
      })
    }
    const oX = function(XX, RX, CX, fX) {
      let nX, oX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "",
        iX = arguments.length > 5 ? arguments[5] : void 0,
        LX = arguments.length > 6 ? arguments[6] : void 0;
      try {
        nX = AX(XX, oX)
      } catch {
        nX = null
      }
      return nX ? (createImageBitmap(nX, {
        premultiplyAlpha: "none",
        colorSpaceConversion: "none",
        ...iX
      }).then((XX => {
        RX(XX)
      }), (() => {
        (0, aX.g)(XX, RX, CX, fX, oX, iX, LX)
      })), null) : (0, aX.g)(XX, RX, CX, fX, oX, iX, LX)
    };
    let iX = "idle";

    function LX() {
      "idle" === iX && "function" === typeof createImageBitmap && (iX = "pending", async function() {
        const XX = document.createElement("canvas");
        XX.width = 1, XX.height = 2;
        const RX = XX.getContext("2d");
        if (!RX) throw new Error("2d context unavailable");
        RX.fillStyle = "#f00", RX.fillRect(0, 0, 1, 1), RX.fillStyle = "#0f0", RX.fillRect(0, 1, 1, 1);
        const CX = AX(XX.toDataURL(), "");
        if (!CX) throw new Error("toDataURL did not produce a base64 data URL");
        const fX = await createImageBitmap(CX, {
          premultiplyAlpha: "none",
          colorSpaceConversion: "none",
          imageOrientation: "flipY"
        });
        RX.drawImage(fX, 0, 0);
        const aX = RX.getImageData(0, 0, 1, 1).data;
        return aX[1] > aX[0]
      }().catch((() => (iX = "idle", !1))).then((XX => {
        "pending" === iX && (iX = "concluded"), XX && (fX.c.loadImage = oX)
      })))
    }
  },
  54019: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => fX.j,
      g: () => fX.r
    });
    var fX = CX(42016);
    (0, fX.u)()
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);