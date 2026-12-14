export const id = 391;
export const ids = [391];
export const modules = {
  65560: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      installImageBitmapTextureLoader: () => yY
    });
    var lY = bY(42470),
      HY = bY(42665);
    (0, HY.n)();
    var vY = bY(5849);

    function qY(YY, QY) {
      if ("string" === typeof YY) {
        const bY = (0, vY.m)(YY);
        return bY ? new Blob([(0, vY.c)(bY.base64)], {
          type: bY.mimeType || QY
        }) : null
      }
      return YY instanceof Blob ? YY : new Blob([YY], {
        type: QY
      })
    }
    const BY = function(YY, QY, bY, lY) {
      let vY, BY = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "",
        VY = arguments.length > 5 ? arguments[5] : void 0,
        yY = arguments.length > 6 ? arguments[6] : void 0;
      try {
        vY = qY(YY, BY)
      } catch {
        vY = null
      }
      return vY ? (createImageBitmap(vY, {
        premultiplyAlpha: "none",
        colorSpaceConversion: "none",
        ...VY
      }).then((YY => {
        QY(YY)
      }), (() => {
        (0, HY.i)(YY, QY, bY, lY, BY, VY, yY)
      })), null) : (0, HY.i)(YY, QY, bY, lY, BY, VY, yY)
    };
    let VY = "idle";

    function yY() {
      "idle" === VY && "function" === typeof createImageBitmap && (VY = "pending", async function() {
        const YY = document.createElement("canvas");
        YY.width = 1, YY.height = 2;
        const QY = YY.getContext("2d");
        if (!QY) throw new Error("2d context unavailable");
        QY.fillStyle = "#f00", QY.fillRect(0, 0, 1, 1), QY.fillStyle = "#0f0", QY.fillRect(0, 1, 1, 1);
        const bY = qY(YY.toDataURL(), "");
        if (!bY) throw new Error("toDataURL did not produce a base64 data URL");
        const lY = await createImageBitmap(bY, {
          premultiplyAlpha: "none",
          colorSpaceConversion: "none",
          imageOrientation: "flipY"
        });
        QY.drawImage(lY, 0, 0);
        const HY = QY.getImageData(0, 0, 1, 1).data;
        return HY[1] > HY[0]
      }().catch((() => (VY = "idle", !1))).then((YY => {
        "pending" === VY && (VY = "concluded"), YY && (lY.b.loadImage = BY)
      })))
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);