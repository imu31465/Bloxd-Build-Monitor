export const id = 664;
export const ids = [664];
export const modules = {
  57065: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      installImageBitmapTextureLoader: () => zx
    });
    var Zx = gx(43995),
      Px = gx(57068),
      Ux = gx(5253);

    function bx(xx, px) {
      if ("string" === typeof xx) {
        const gx = (0, Ux.m)(xx);
        return gx ? new Blob([(0, Ux.d)(gx.base64)], {
          type: gx.mimeType || px
        }) : null
      }
      return xx instanceof Blob ? xx : new Blob([xx], {
        type: px
      })
    }
    const Fx = function(xx, px, gx, Zx) {
      let Ux, Fx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "",
        fx = arguments.length > 5 ? arguments[5] : void 0,
        zx = arguments.length > 6 ? arguments[6] : void 0;
      try {
        Ux = bx(xx, Fx)
      } catch {
        Ux = null
      }
      return Ux ? (createImageBitmap(Ux, {
        premultiplyAlpha: "none",
        colorSpaceConversion: "none",
        ...fx
      }).then((xx => {
        px(xx)
      }), (() => {
        (0, Px.g)(xx, px, gx, Zx, Fx, fx, zx)
      })), null) : (0, Px.g)(xx, px, gx, Zx, Fx, fx, zx)
    };
    let fx = "idle";

    function zx() {
      "idle" === fx && "function" === typeof createImageBitmap && (fx = "pending", async function() {
        const xx = document.createElement("canvas");
        xx.width = 1, xx.height = 2;
        const px = xx.getContext("2d");
        if (!px) throw new Error("2d context unavailable");
        px.fillStyle = "#f00", px.fillRect(0, 0, 1, 1), px.fillStyle = "#0f0", px.fillRect(0, 1, 1, 1);
        const gx = bx(xx.toDataURL(), "");
        if (!gx) throw new Error("toDataURL did not produce a base64 data URL");
        const Zx = await createImageBitmap(gx, {
          premultiplyAlpha: "none",
          colorSpaceConversion: "none",
          imageOrientation: "flipY"
        });
        px.drawImage(Zx, 0, 0);
        const Px = px.getImageData(0, 0, 1, 1).data;
        return Px[1] > Px[0]
      }().catch((() => (fx = "idle", !1))).then((xx => {
        "pending" === fx && (fx = "concluded"), xx && (Zx.e.loadImage = Fx)
      })))
    }
  },
  57068: (xx, px, gx) => {
    gx.d(px, {
      d: () => Zx.i,
      g: () => Zx.q
    });
    var Zx = gx(44160);
    (0, Zx.u)()
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);