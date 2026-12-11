export const id = 368;
export const ids = [368];
export const modules = {
  64120: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      installImageBitmapTextureLoader: () => cx
    });
    var Kx = Hx(41427),
      rx = Hx(41595);
    (0, rx.p)();
    var vx = Hx(5664);

    function Bx(xx, Ex) {
      if ("string" === typeof xx) {
        const Hx = (0, vx.j)(xx);
        return Hx ? new Blob([(0, vx.e)(Hx.base64)], {
          type: Hx.mimeType || Ex
        }) : null
      }
      return xx instanceof Blob ? xx : new Blob([xx], {
        type: Ex
      })
    }
    const ox = function(xx, Ex, Hx, Kx) {
      let vx, ox = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "",
        fx = arguments.length > 5 ? arguments[5] : void 0,
        cx = arguments.length > 6 ? arguments[6] : void 0;
      try {
        vx = Bx(xx, ox)
      } catch {
        vx = null
      }
      return vx ? (createImageBitmap(vx, {
        premultiplyAlpha: "none",
        colorSpaceConversion: "none",
        ...fx
      }).then((xx => {
        Ex(xx)
      }), (() => {
        (0, rx.m)(xx, Ex, Hx, Kx, ox, fx, cx)
      })), null) : (0, rx.m)(xx, Ex, Hx, Kx, ox, fx, cx)
    };
    let fx = "idle";

    function cx() {
      "idle" === fx && "function" === typeof createImageBitmap && (fx = "pending", async function() {
        const xx = document.createElement("canvas");
        xx.width = 1, xx.height = 2;
        const Ex = xx.getContext("2d");
        if (!Ex) throw new Error("2d context unavailable");
        Ex.fillStyle = "#f00", Ex.fillRect(0, 0, 1, 1), Ex.fillStyle = "#0f0", Ex.fillRect(0, 1, 1, 1);
        const Hx = Bx(xx.toDataURL(), "");
        if (!Hx) throw new Error("toDataURL did not produce a base64 data URL");
        const Kx = await createImageBitmap(Hx, {
          premultiplyAlpha: "none",
          colorSpaceConversion: "none",
          imageOrientation: "flipY"
        });
        Ex.drawImage(Kx, 0, 0);
        const rx = Ex.getImageData(0, 0, 1, 1).data;
        return rx[1] > rx[0]
      }().catch((() => (fx = "idle", !1))).then((xx => {
        "pending" === fx && (fx = "concluded"), xx && (Kx.e.loadImage = ox)
      })))
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);