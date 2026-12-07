export const id = 134;
export const ids = [134];
export const modules = {
  7031: (xx, px) => {
    px.b = function(xx, px) {
      if (xx && px) {
        var gx = Array.isArray(px) ? px : px.split(","),
          Zx = xx.name || "",
          Px = (xx.type || "").toLowerCase(),
          Ux = Px.replace(/\/.*$/, "");
        return gx.some((function(xx) {
          var px = xx.trim().toLowerCase();
          return "." === px.charAt(0) ? Zx.toLowerCase().endsWith(px) : px.endsWith("/*") ? Ux === px.replace(/\/.*$/, "") : Px === px
        }))
      }
      return !0
    }
  },
  7013: (xx, px, gx) => {
    gx.d(px, {
      d: () => wp
    });
    var Zx = gx(74),
      Px = gx(7019),
      Ux = gx.n(Px);

    function bx(xx, px, gx, Zx) {
      return new(gx || (gx = Promise))((function(Px, Ux) {
        function bx(xx) {
          try {
            fx(Zx.next(xx))
          } catch (px) {
            Ux(px)
          }
        }

        function Fx(xx) {
          try {
            fx(Zx.throw(xx))
          } catch (px) {
            Ux(px)
          }
        }

        function fx(xx) {
          var px;
          xx.done ? Px(xx.value) : (px = xx.value, px instanceof gx ? px : new gx((function(xx) {
            xx(px)
          }))).then(bx, Fx)
        }
        fx((Zx = Zx.apply(xx, px || [])).next())
      }))
    }

    function Fx(xx, px) {
      var gx, Zx, Px, Ux, bx = {
        label: 0,
        sent: function() {
          if (1 & Px[0]) throw Px[1];
          return Px[1]
        },
        trys: [],
        ops: []
      };
      return Ux = {
        next: Fx(0),
        throw: Fx(1),
        return: Fx(2)
      }, "function" === typeof Symbol && (Ux[Symbol.iterator] = function() {
        return this
      }), Ux;

      function Fx(Fx) {
        return function(fx) {
          return function(Fx) {
            if (gx) throw new TypeError("Generator is already executing.");
            for (; Ux && (Ux = 0, Fx[0] && (bx = 0)), bx;) try {
              if (gx = 1, Zx && (Px = 2 & Fx[0] ? Zx.return : Fx[0] ? Zx.throw || ((Px = Zx.return) && Px.call(Zx), 0) : Zx.next) && !(Px = Px.call(Zx, Fx[1])).done) return Px;
              switch (Zx = 0, Px && (Fx = [2 & Fx[0], Px.value]), Fx[0]) {
                case 0:
                case 1:
                  Px = Fx;
                  break;
                case 4:
                  return bx.label++, {
                    value: Fx[1],
                    done: !1
                  };
                case 5:
                  bx.label++, Zx = Fx[1], Fx = [0];
                  continue;
                case 7:
                  Fx = bx.ops.pop(), bx.trys.pop();
                  continue;
                default:
                  if (!(Px = (Px = bx.trys).length > 0 && Px[Px.length - 1]) && (6 === Fx[0] || 2 === Fx[0])) {
                    bx = 0;
                    continue
                  }
                  if (3 === Fx[0] && (!Px || Fx[1] > Px[0] && Fx[1] < Px[3])) {
                    bx.label = Fx[1];
                    break
                  }
                  if (6 === Fx[0] && bx.label < Px[1]) {
                    bx.label = Px[1], Px = Fx;
                    break
                  }
                  if (Px && bx.label < Px[2]) {
                    bx.label = Px[2], bx.ops.push(Fx);
                    break
                  }
                  Px[2] && bx.ops.pop(), bx.trys.pop();
                  continue
              }
              Fx = px.call(xx, bx)
            } catch (fx) {
              Fx = [6, fx], Zx = 0
            } finally {
              gx = Px = 0
            }
            if (5 & Fx[0]) throw Fx[1];
            return {
              value: Fx[0] ? Fx[1] : void 0,
              done: !0
            }
          }([Fx, fx])
        }
      }
    }
    Object.create;

    function fx(xx, px) {
      var gx = "function" === typeof Symbol && xx[Symbol.iterator];
      if (!gx) return xx;
      var Zx, Px, Ux = gx.call(xx),
        bx = [];
      try {
        for (;
          (void 0 === px || px-- > 0) && !(Zx = Ux.next()).done;) bx.push(Zx.value)
      } catch (Fx) {
        Px = {
          error: Fx
        }
      } finally {
        try {
          Zx && !Zx.done && (gx = Ux.return) && gx.call(Ux)
        } finally {
          if (Px) throw Px.error
        }
      }
      return bx
    }

    function zx(xx, px, gx) {
      if (gx || 2 === arguments.length)
        for (var Zx, Px = 0, Ux = px.length; Px < Ux; Px++) !Zx && Px in px || (Zx || (Zx = Array.prototype.slice.call(px, 0, Px)), Zx[Px] = px[Px]);
      return xx.concat(Zx || Array.prototype.slice.call(px))
    }
    Object.create;
    "function" === typeof SuppressedError && SuppressedError;
    var kx = new Map([
      ["aac", "audio/aac"],
      ["abw", "application/x-abiword"],
      ["arc", "application/x-freearc"],
      ["avif", "image/avif"],
      ["avi", "video/x-msvideo"],
      ["azw", "application/vnd.amazon.ebook"],
      ["bin", "application/octet-stream"],
      ["bmp", "image/bmp"],
      ["bz", "application/x-bzip"],
      ["bz2", "application/x-bzip2"],
      ["cda", "application/x-cdf"],
      ["csh", "application/x-csh"],
      ["css", "text/css"],
      ["csv", "text/csv"],
      ["doc", "application/msword"],
      ["docx", "application/vnd.openxmlformats-officedocument.wordprocessingml.document"],
      ["eot", "application/vnd.ms-fontobject"],
      ["epub", "application/epub+zip"],
      ["gz", "application/gzip"],
      ["gif", "image/gif"],
      ["heic", "image/heic"],
      ["heif", "image/heif"],
      ["htm", "text/html"],
      ["html", "text/html"],
      ["ico", "image/vnd.microsoft.icon"],
      ["ics", "text/calendar"],
      ["jar", "application/java-archive"],
      ["jpeg", "image/jpeg"],
      ["jpg", "image/jpeg"],
      ["js", "text/javascript"],
      ["json", "application/json"],
      ["jsonld", "application/ld+json"],
      ["mid", "audio/midi"],
      ["midi", "audio/midi"],
      ["mjs", "text/javascript"],
      ["mp3", "audio/mpeg"],
      ["mp4", "video/mp4"],
      ["mpeg", "video/mpeg"],
      ["mpkg", "application/vnd.apple.installer+xml"],
      ["odp", "application/vnd.oasis.opendocument.presentation"],
      ["ods", "application/vnd.oasis.opendocument.spreadsheet"],
      ["odt", "application/vnd.oasis.opendocument.text"],
      ["oga", "audio/ogg"],
      ["ogv", "video/ogg"],
      ["ogx", "application/ogg"],
      ["opus", "audio/opus"],
      ["otf", "font/otf"],
      ["png", "image/png"],
      ["pdf", "application/pdf"],
      ["php", "application/x-httpd-php"],
      ["ppt", "application/vnd.ms-powerpoint"],
      ["pptx", "application/vnd.openxmlformats-officedocument.presentationml.presentation"],
      ["rar", "application/vnd.rar"],
      ["rtf", "application/rtf"],
      ["sh", "application/x-sh"],
      ["svg", "image/svg+xml"],
      ["swf", "application/x-shockwave-flash"],
      ["tar", "application/x-tar"],
      ["tif", "image/tiff"],
      ["tiff", "image/tiff"],
      ["ts", "video/mp2t"],
      ["ttf", "font/ttf"],
      ["txt", "text/plain"],
      ["vsd", "application/vnd.visio"],
      ["wav", "audio/wav"],
      ["weba", "audio/webm"],
      ["webm", "video/webm"],
      ["webp", "image/webp"],
      ["woff", "font/woff"],
      ["woff2", "font/woff2"],
      ["xhtml", "application/xhtml+xml"],
      ["xls", "application/vnd.ms-excel"],
      ["xlsx", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"],
      ["xml", "application/xml"],
      ["xul", "application/vnd.mozilla.xul+xml"],
      ["zip", "application/zip"],
      ["7z", "application/x-7z-compressed"],
      ["mkv", "video/x-matroska"],
      ["mov", "video/quicktime"],
      ["vz", "application/vnd.ms-outlook"]
    ]);

    function sx(xx, px) {
      var gx = function(xx) {
        var px = xx.name;
        if (px && -1 !== px.lastIndexOf(".") && !xx.type) {
          var gx = px.split(".").pop().toLowerCase(),
            Zx = kx.get(gx);
          Zx && Object.defineProperty(xx, "type", {
            value: Zx,
            writable: !1,
            configurable: !1,
            enumerable: !0
          })
        }
        return xx
      }(xx);
      if ("string" !== typeof gx.path) {
        var Zx = xx.webkitRelativePath;
        Object.defineProperty(gx, "path", {
          value: "string" === typeof px ? px : "string" === typeof Zx && Zx.length > 0 ? Zx : xx.name,
          writable: !1,
          configurable: !1,
          enumerable: !0
        })
      }
      return gx
    }
    var ax = [".DS_Store", "Thumbs.db"];

    function wx(xx) {
      return "object" === typeof xx && null !== xx
    }

    function Nx(xx) {
      return vx(xx.target.files).map((function(xx) {
        return sx(xx)
      }))
    }

    function lx(xx) {
      return bx(this, void 0, void 0, (function() {
        return Fx(this, (function(px) {
          switch (px.label) {
            case 0:
              return [4, Promise.all(xx.map((function(xx) {
                return xx.getFile()
              })))];
            case 1:
              return [2, px.sent().map((function(xx) {
                return sx(xx)
              }))]
          }
        }))
      }))
    }

    function Ix(xx, px) {
      return bx(this, void 0, void 0, (function() {
        var gx;
        return Fx(this, (function(Zx) {
          switch (Zx.label) {
            case 0:
              return xx.items ? (gx = vx(xx.items).filter((function(xx) {
                return "file" === xx.kind
              })), "drop" !== px ? [2, gx] : [4, Promise.all(gx.map(dx))]) : [3, 2];
            case 1:
              return [2, cx(Yx(Zx.sent()))];
            case 2:
              return [2, cx(vx(xx.files).map((function(xx) {
                return sx(xx)
              })))]
          }
        }))
      }))
    }

    function cx(xx) {
      return xx.filter((function(xx) {
        return -1 === ax.indexOf(xx.name)
      }))
    }

    function vx(xx) {
      if (null === xx) return [];
      for (var px = [], gx = 0; gx < xx.length; gx++) {
        var Zx = xx[gx];
        px.push(Zx)
      }
      return px
    }

    function dx(xx) {
      if ("function" !== typeof xx.webkitGetAsEntry) return qx(xx);
      var px = xx.webkitGetAsEntry();
      return px && px.isDirectory ? nx(px) : qx(xx)
    }

    function Yx(xx) {
      return xx.reduce((function(xx, px) {
        return zx(zx([], fx(xx), !1), fx(Array.isArray(px) ? Yx(px) : [px]), !1)
      }), [])
    }

    function qx(xx) {
      var px = xx.getAsFile();
      if (!px) return Promise.reject("".concat(xx, " is not a File"));
      var gx = sx(px);
      return Promise.resolve(gx)
    }

    function hx(xx) {
      return bx(this, void 0, void 0, (function() {
        return Fx(this, (function(px) {
          return [2, xx.isDirectory ? nx(xx) : ox(xx)]
        }))
      }))
    }

    function nx(xx) {
      var px = xx.createReader();
      return new Promise((function(xx, gx) {
        var Zx = [];
        ! function Px() {
          var Ux = this;
          px.readEntries((function(px) {
            return bx(Ux, void 0, void 0, (function() {
              var Ux, bx, fx;
              return Fx(this, (function(Fx) {
                switch (Fx.label) {
                  case 0:
                    if (px.length) return [3, 5];
                    Fx.label = 1;
                  case 1:
                    return Fx.trys.push([1, 3, , 4]), [4, Promise.all(Zx)];
                  case 2:
                    return Ux = Fx.sent(), xx(Ux), [3, 4];
                  case 3:
                    return bx = Fx.sent(), gx(bx), [3, 4];
                  case 4:
                    return [3, 6];
                  case 5:
                    fx = Promise.all(px.map(hx)), Zx.push(fx), Px(), Fx.label = 6;
                  case 6:
                    return [2]
                }
              }))
            }))
          }), (function(xx) {
            gx(xx)
          }))
        }()
      }))
    }

    function ox(xx) {
      return bx(this, void 0, void 0, (function() {
        return Fx(this, (function(px) {
          return [2, new Promise((function(px, gx) {
            xx.file((function(gx) {
              var Zx = sx(gx, xx.fullPath);
              px(Zx)
            }), (function(xx) {
              gx(xx)
            }))
          }))]
        }))
      }))
    }
    var Lx = gx(7031);

    function Tx(xx) {
      return function(xx) {
        if (Array.isArray(xx)) return yx(xx)
      }(xx) || function(xx) {
        if ("undefined" !== typeof Symbol && null != xx[Symbol.iterator] || null != xx["@@iterator"]) return Array.from(xx)
      }(xx) || Xx(xx) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Cx(xx, px) {
      var gx = Object.keys(xx);
      if (Object.getOwnPropertySymbols) {
        var Zx = Object.getOwnPropertySymbols(xx);
        px && (Zx = Zx.filter((function(px) {
          return Object.getOwnPropertyDescriptor(xx, px).enumerable
        }))), gx.push.apply(gx, Zx)
      }
      return gx
    }

    function Hx(xx) {
      for (var px = 1; px < arguments.length; px++) {
        var gx = null != arguments[px] ? arguments[px] : {};
        px % 2 ? Cx(Object(gx), !0).forEach((function(px) {
          Bx(xx, px, gx[px])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(xx, Object.getOwnPropertyDescriptors(gx)) : Cx(Object(gx)).forEach((function(px) {
          Object.defineProperty(xx, px, Object.getOwnPropertyDescriptor(gx, px))
        }))
      }
      return xx
    }

    function Bx(xx, px, gx) {
      return px in xx ? Object.defineProperty(xx, px, {
        value: gx,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : xx[px] = gx, xx
    }

    function ex(xx, px) {
      return function(xx) {
        if (Array.isArray(xx)) return xx
      }(xx) || function(xx, px) {
        var gx = null == xx ? null : "undefined" !== typeof Symbol && xx[Symbol.iterator] || xx["@@iterator"];
        if (null == gx) return;
        var Zx, Px, Ux = [],
          bx = !0,
          Fx = !1;
        try {
          for (gx = gx.call(xx); !(bx = (Zx = gx.next()).done) && (Ux.push(Zx.value), !px || Ux.length !== px); bx = !0);
        } catch (fx) {
          Fx = !0, Px = fx
        } finally {
          try {
            bx || null == gx.return || gx.return()
          } finally {
            if (Fx) throw Px
          }
        }
        return Ux
      }(xx, px) || Xx(xx, px) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Xx(xx, px) {
      if (xx) {
        if ("string" === typeof xx) return yx(xx, px);
        var gx = Object.prototype.toString.call(xx).slice(8, -1);
        return "Object" === gx && xx.constructor && (gx = xx.constructor.name), "Map" === gx || "Set" === gx ? Array.from(xx) : "Arguments" === gx || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(gx) ? yx(xx, px) : void 0
      }
    }

    function yx(xx, px) {
      (null == px || px > xx.length) && (px = xx.length);
      for (var gx = 0, Zx = new Array(px); gx < px; gx++) Zx[gx] = xx[gx];
      return Zx
    }
    var Dx = "file-invalid-type",
      Jx = "file-too-large",
      Qx = "file-too-small",
      Kx = "too-many-files",
      Wx = function(xx) {
        xx = Array.isArray(xx) && 1 === xx.length ? xx[0] : xx;
        var px = Array.isArray(xx) ? "one of ".concat(xx.join(", ")) : xx;
        return {
          code: Dx,
          message: "File type must be ".concat(px)
        }
      },
      tx = function(xx) {
        return {
          code: Jx,
          message: "File is larger than ".concat(xx, " ").concat(1 === xx ? "byte" : "bytes")
        }
      },
      Ox = function(xx) {
        return {
          code: Qx,
          message: "File is smaller than ".concat(xx, " ").concat(1 === xx ? "byte" : "bytes")
        }
      },
      Vx = {
        code: Kx,
        message: "Too many files"
      };

    function Mx(xx, px) {
      var gx = "application/x-moz-file" === xx.type || (0, Lx.b)(xx, px);
      return [gx, gx ? null : Wx(px)]
    }

    function Gx(xx, px, gx) {
      if (Sx(xx.size))
        if (Sx(px) && Sx(gx)) {
          if (xx.size > gx) return [!1, tx(gx)];
          if (xx.size < px) return [!1, Ox(px)]
        } else {
          if (Sx(px) && xx.size < px) return [!1, Ox(px)];
          if (Sx(gx) && xx.size > gx) return [!1, tx(gx)]
        } return [!0, null]
    }

    function Sx(xx) {
      return void 0 !== xx && null !== xx
    }

    function ux(xx) {
      return "function" === typeof xx.isPropagationStopped ? xx.isPropagationStopped() : "undefined" !== typeof xx.cancelBubble && xx.cancelBubble
    }

    function ix(xx) {
      return xx.dataTransfer ? Array.prototype.some.call(xx.dataTransfer.types, (function(xx) {
        return "Files" === xx || "application/x-moz-file" === xx
      })) : !!xx.target && !!xx.target.files
    }

    function rx(xx) {
      xx.preventDefault()
    }

    function mx() {
      for (var xx = arguments.length, px = new Array(xx), gx = 0; gx < xx; gx++) px[gx] = arguments[gx];
      return function(xx) {
        for (var gx = arguments.length, Zx = new Array(gx > 1 ? gx - 1 : 0), Px = 1; Px < gx; Px++) Zx[Px - 1] = arguments[Px];
        return px.some((function(px) {
          return !ux(xx) && px && px.apply(void 0, [xx].concat(Zx)), ux(xx)
        }))
      }
    }

    function Ex(xx) {
      return "audio/*" === xx || "video/*" === xx || "image/*" === xx || "text/*" === xx || /\w+\/[-+.\w]+/g.test(xx)
    }

    function jx(xx) {
      return /^.*\.[\w]+$/.test(xx)
    }
    var Rx = ["children"],
      Ax = ["open"],
      xp = ["refKey", "role", "onKeyDown", "onFocus", "onBlur", "onClick", "onDragEnter", "onDragOver", "onDragLeave", "onDrop"],
      pp = ["refKey", "onChange", "onClick"];

    function gp(xx) {
      return function(xx) {
        if (Array.isArray(xx)) return Up(xx)
      }(xx) || function(xx) {
        if ("undefined" !== typeof Symbol && null != xx[Symbol.iterator] || null != xx["@@iterator"]) return Array.from(xx)
      }(xx) || Pp(xx) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Zp(xx, px) {
      return function(xx) {
        if (Array.isArray(xx)) return xx
      }(xx) || function(xx, px) {
        var gx = null == xx ? null : "undefined" !== typeof Symbol && xx[Symbol.iterator] || xx["@@iterator"];
        if (null == gx) return;
        var Zx, Px, Ux = [],
          bx = !0,
          Fx = !1;
        try {
          for (gx = gx.call(xx); !(bx = (Zx = gx.next()).done) && (Ux.push(Zx.value), !px || Ux.length !== px); bx = !0);
        } catch (fx) {
          Fx = !0, Px = fx
        } finally {
          try {
            bx || null == gx.return || gx.return()
          } finally {
            if (Fx) throw Px
          }
        }
        return Ux
      }(xx, px) || Pp(xx, px) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Pp(xx, px) {
      if (xx) {
        if ("string" === typeof xx) return Up(xx, px);
        var gx = Object.prototype.toString.call(xx).slice(8, -1);
        return "Object" === gx && xx.constructor && (gx = xx.constructor.name), "Map" === gx || "Set" === gx ? Array.from(xx) : "Arguments" === gx || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(gx) ? Up(xx, px) : void 0
      }
    }

    function Up(xx, px) {
      (null == px || px > xx.length) && (px = xx.length);
      for (var gx = 0, Zx = new Array(px); gx < px; gx++) Zx[gx] = xx[gx];
      return Zx
    }

    function bp(xx, px) {
      var gx = Object.keys(xx);
      if (Object.getOwnPropertySymbols) {
        var Zx = Object.getOwnPropertySymbols(xx);
        px && (Zx = Zx.filter((function(px) {
          return Object.getOwnPropertyDescriptor(xx, px).enumerable
        }))), gx.push.apply(gx, Zx)
      }
      return gx
    }

    function Fp(xx) {
      for (var px = 1; px < arguments.length; px++) {
        var gx = null != arguments[px] ? arguments[px] : {};
        px % 2 ? bp(Object(gx), !0).forEach((function(px) {
          fp(xx, px, gx[px])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(xx, Object.getOwnPropertyDescriptors(gx)) : bp(Object(gx)).forEach((function(px) {
          Object.defineProperty(xx, px, Object.getOwnPropertyDescriptor(gx, px))
        }))
      }
      return xx
    }

    function fp(xx, px, gx) {
      return px in xx ? Object.defineProperty(xx, px, {
        value: gx,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : xx[px] = gx, xx
    }

    function zp(xx, px) {
      if (null == xx) return {};
      var gx, Zx, Px = function(xx, px) {
        if (null == xx) return {};
        var gx, Zx, Px = {},
          Ux = Object.keys(xx);
        for (Zx = 0; Zx < Ux.length; Zx++) gx = Ux[Zx], px.indexOf(gx) >= 0 || (Px[gx] = xx[gx]);
        return Px
      }(xx, px);
      if (Object.getOwnPropertySymbols) {
        var Ux = Object.getOwnPropertySymbols(xx);
        for (Zx = 0; Zx < Ux.length; Zx++) gx = Ux[Zx], px.indexOf(gx) >= 0 || Object.prototype.propertyIsEnumerable.call(xx, gx) && (Px[gx] = xx[gx])
      }
      return Px
    }
    var kp = (0, Zx.forwardRef)((function(xx, px) {
      var gx = xx.children,
        Px = wp(zp(xx, Rx)),
        Ux = Px.open,
        bx = zp(Px, Ax);
      return (0, Zx.useImperativeHandle)(px, (function() {
        return {
          open: Ux
        }
      }), [Ux]), Zx.createElement(Zx.Fragment, null, gx(Fp(Fp({}, bx), {}, {
        open: Ux
      })))
    }));
    kp.displayName = "Dropzone";
    var sp = {
      disabled: !1,
      getFilesFromEvent: function(xx) {
        return bx(this, void 0, void 0, (function() {
          return Fx(this, (function(px) {
            return wx(xx) && wx(xx.dataTransfer) ? [2, Ix(xx.dataTransfer, xx.type)] : function(xx) {
              return wx(xx) && wx(xx.target)
            }(xx) ? [2, Nx(xx)] : Array.isArray(xx) && xx.every((function(xx) {
              return "getFile" in xx && "function" === typeof xx.getFile
            })) ? [2, lx(xx)] : [2, []]
          }))
        }))
      },
      maxSize: 1 / 0,
      minSize: 0,
      multiple: !0,
      maxFiles: 0,
      preventDropOnDocument: !0,
      noClick: !1,
      noKeyboard: !1,
      noDrag: !1,
      noDragEventsBubbling: !1,
      validator: null,
      useFsAccessApi: !0,
      autoFocus: !1
    };
    kp.defaultProps = sp, kp.propTypes = {
      children: Ux().func,
      accept: Ux().objectOf(Ux().arrayOf(Ux().string)),
      multiple: Ux().bool,
      preventDropOnDocument: Ux().bool,
      noClick: Ux().bool,
      noKeyboard: Ux().bool,
      noDrag: Ux().bool,
      noDragEventsBubbling: Ux().bool,
      minSize: Ux().number,
      maxSize: Ux().number,
      maxFiles: Ux().number,
      disabled: Ux().bool,
      getFilesFromEvent: Ux().func,
      onFileDialogCancel: Ux().func,
      onFileDialogOpen: Ux().func,
      useFsAccessApi: Ux().bool,
      autoFocus: Ux().bool,
      onDragEnter: Ux().func,
      onDragLeave: Ux().func,
      onDragOver: Ux().func,
      onDrop: Ux().func,
      onDropAccepted: Ux().func,
      onDropRejected: Ux().func,
      onError: Ux().func,
      validator: Ux().func
    };
    var ap = {
      rC: !1,
      isFileDialogActive: !1,
      isDragActive: !1,
      isDragAccept: !1,
      isDragReject: !1,
      acceptedFiles: [],
      fileRejections: []
    };

    function wp() {
      var xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        px = Fp(Fp({}, sp), xx),
        gx = px.accept,
        Px = px.disabled,
        Ux = px.getFilesFromEvent,
        bx = px.maxSize,
        Fx = px.minSize,
        fx = px.multiple,
        zx = px.maxFiles,
        kx = px.onDragEnter,
        sx = px.onDragLeave,
        ax = px.onDragOver,
        wx = px.onDrop,
        Nx = px.onDropAccepted,
        lx = px.onDropRejected,
        Ix = px.onFileDialogCancel,
        cx = px.onFileDialogOpen,
        vx = px.useFsAccessApi,
        dx = px.autoFocus,
        Yx = px.preventDropOnDocument,
        qx = px.noClick,
        hx = px.noKeyboard,
        nx = px.noDrag,
        ox = px.noDragEventsBubbling,
        Lx = px.onError,
        Cx = px.validator,
        Xx = (0, Zx.useMemo)((function() {
          return function(xx) {
            if (Sx(xx)) return Object.entries(xx).reduce((function(xx, px) {
              var gx = ex(px, 2),
                Zx = gx[0],
                Px = gx[1];
              return [].concat(Tx(xx), [Zx], Tx(Px))
            }), []).filter((function(xx) {
              return Ex(xx) || jx(xx)
            })).join(",")
          }(gx)
        }), [gx]),
        yx = (0, Zx.useMemo)((function() {
          return function(xx) {
            return Sx(xx) ? [{
              description: "Files",
              accept: Object.entries(xx).filter((function(xx) {
                var px = ex(xx, 2),
                  gx = px[0],
                  Zx = px[1],
                  Px = !0;
                return Ex(gx) || (console.warn('Skipped "'.concat(gx, '" because it is not a valid MIME type. Check https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types/Common_types for a list of valid MIME types.')), Px = !1), Array.isArray(Zx) && Zx.every(jx) || (console.warn('Skipped "'.concat(gx, '" because an invalid file extension was provided.')), Px = !1), Px
              })).reduce((function(xx, px) {
                var gx = ex(px, 2),
                  Zx = gx[0],
                  Px = gx[1];
                return Hx(Hx({}, xx), {}, Bx({}, Zx, Px))
              }), {})
            }] : xx
          }(gx)
        }), [gx]),
        Dx = (0, Zx.useMemo)((function() {
          return "function" === typeof cx ? cx : lp
        }), [cx]),
        Jx = (0, Zx.useMemo)((function() {
          return "function" === typeof Ix ? Ix : lp
        }), [Ix]),
        Qx = (0, Zx.useRef)(null),
        Kx = (0, Zx.useRef)(null),
        Wx = Zp((0, Zx.useReducer)(Np, ap), 2),
        tx = Wx[0],
        Ox = Wx[1],
        Rx = tx.rC,
        Ax = tx.isFileDialogActive,
        Pp = (0, Zx.useRef)("undefined" !== typeof window && window.isSecureContext && vx && "showOpenFilePicker" in window),
        Up = function() {
          !Pp.current && Ax && setTimeout((function() {
            Kx.current && (Kx.current.files.length || (Ox({
              type: "closeDialog"
            }), Jx()))
          }), 300)
        };
      (0, Zx.useEffect)((function() {
        return window.addEventListener("focus", Up, !1),
          function() {
            window.removeEventListener("focus", Up, !1)
          }
      }), [Kx, Ax, Jx, Pp]);
      var bp = (0, Zx.useRef)([]),
        kp = function(xx) {
          Qx.current && Qx.current.contains(xx.target) || (xx.preventDefault(), bp.current = [])
        };
      (0, Zx.useEffect)((function() {
        return Yx && (document.addEventListener("dragover", rx, !1), document.addEventListener("drop", kp, !1)),
          function() {
            Yx && (document.removeEventListener("dragover", rx), document.removeEventListener("drop", kp))
          }
      }), [Qx, Yx]), (0, Zx.useEffect)((function() {
        return !Px && dx && Qx.current && Qx.current.focus(),
          function() {}
      }), [Qx, dx, Px]);
      var wp = (0, Zx.useCallback)((function(xx) {
          Lx ? Lx(xx) : console.error(xx)
        }), [Lx]),
        Ip = (0, Zx.useCallback)((function(xx) {
          xx.preventDefault(), xx.persist(), Bp(xx), bp.current = [].concat(gp(bp.current), [xx.target]), ix(xx) && Promise.resolve(Ux(xx)).then((function(px) {
            if (!ux(xx) || ox) {
              var gx = px.length,
                Zx = gx > 0 && function(xx) {
                  var px = xx.files,
                    gx = xx.accept,
                    Zx = xx.minSize,
                    Px = xx.maxSize,
                    Ux = xx.multiple,
                    bx = xx.maxFiles,
                    Fx = xx.validator;
                  return !(!Ux && px.length > 1 || Ux && bx >= 1 && px.length > bx) && px.every((function(xx) {
                    var px = ex(Mx(xx, gx), 1)[0],
                      Ux = ex(Gx(xx, Zx, Px), 1)[0],
                      bx = Fx ? Fx(xx) : null;
                    return px && Ux && !bx
                  }))
                }({
                  files: px,
                  accept: Xx,
                  minSize: Fx,
                  maxSize: bx,
                  multiple: fx,
                  maxFiles: zx,
                  validator: Cx
                });
              Ox({
                isDragAccept: Zx,
                isDragReject: gx > 0 && !Zx,
                isDragActive: !0,
                type: "setDraggedFiles"
              }), kx && kx(xx)
            }
          })).catch((function(xx) {
            return wp(xx)
          }))
        }), [Ux, kx, wp, ox, Xx, Fx, bx, fx, zx, Cx]),
        cp = (0, Zx.useCallback)((function(xx) {
          xx.preventDefault(), xx.persist(), Bp(xx);
          var px = ix(xx);
          if (px && xx.dataTransfer) try {
            xx.dataTransfer.dropEffect = "copy"
          } catch (gx) {}
          return px && ax && ax(xx), !1
        }), [ax, ox]),
        vp = (0, Zx.useCallback)((function(xx) {
          xx.preventDefault(), xx.persist(), Bp(xx);
          var px = bp.current.filter((function(xx) {
              return Qx.current && Qx.current.contains(xx)
            })),
            gx = px.indexOf(xx.target); - 1 !== gx && px.splice(gx, 1), bp.current = px, px.length > 0 || (Ox({
            type: "setDraggedFiles",
            isDragActive: !1,
            isDragAccept: !1,
            isDragReject: !1
          }), ix(xx) && sx && sx(xx))
        }), [Qx, sx, ox]),
        dp = (0, Zx.useCallback)((function(xx, px) {
          var gx = [],
            Zx = [];
          xx.forEach((function(xx) {
            var px = Zp(Mx(xx, Xx), 2),
              Px = px[0],
              Ux = px[1],
              fx = Zp(Gx(xx, Fx, bx), 2),
              zx = fx[0],
              kx = fx[1],
              sx = Cx ? Cx(xx) : null;
            if (Px && zx && !sx) gx.push(xx);
            else {
              var ax = [Ux, kx];
              sx && (ax = ax.concat(sx)), Zx.push({
                file: xx,
                errors: ax.filter((function(xx) {
                  return xx
                }))
              })
            }
          })), (!fx && gx.length > 1 || fx && zx >= 1 && gx.length > zx) && (gx.forEach((function(xx) {
            Zx.push({
              file: xx,
              errors: [Vx]
            })
          })), gx.splice(0)), Ox({
            acceptedFiles: gx,
            fileRejections: Zx,
            type: "setFiles"
          }), wx && wx(gx, Zx, px), Zx.length > 0 && lx && lx(Zx, px), gx.length > 0 && Nx && Nx(gx, px)
        }), [Ox, fx, Xx, Fx, bx, zx, wx, Nx, lx, Cx]),
        Yp = (0, Zx.useCallback)((function(xx) {
          xx.preventDefault(), xx.persist(), Bp(xx), bp.current = [], ix(xx) && Promise.resolve(Ux(xx)).then((function(px) {
            ux(xx) && !ox || dp(px, xx)
          })).catch((function(xx) {
            return wp(xx)
          })), Ox({
            type: "reset"
          })
        }), [Ux, dp, wp, ox]),
        qp = (0, Zx.useCallback)((function() {
          if (Pp.current) {
            Ox({
              type: "openDialog"
            }), Dx();
            var xx = {
              multiple: fx,
              types: yx
            };
            window.showOpenFilePicker(xx).then((function(xx) {
              return Ux(xx)
            })).then((function(xx) {
              dp(xx, null), Ox({
                type: "closeDialog"
              })
            })).catch((function(xx) {
              var px;
              (px = xx) instanceof DOMException && ("AbortError" === px.name || px.code === px.ABORT_ERR) ? (Jx(xx), Ox({
                type: "closeDialog"
              })) : ! function(xx) {
                return xx instanceof DOMException && ("SecurityError" === xx.name || xx.code === xx.SECURITY_ERR)
              }(xx) ? wp(xx) : (Pp.current = !1, Kx.current ? (Kx.current.value = null, Kx.current.click()) : wp(new Error("Cannot open the file picker because the https://developer.mozilla.org/en-US/docs/Web/API/File_System_Access_API is not supported and no <input> was provided.")))
            }))
          } else Kx.current && (Ox({
            type: "openDialog"
          }), Dx(), Kx.current.value = null, Kx.current.click())
        }), [Ox, Dx, Jx, vx, dp, wp, yx, fx]),
        hp = (0, Zx.useCallback)((function(xx) {
          Qx.current && Qx.current.isEqualNode(xx.target) && (" " !== xx.key && "Enter" !== xx.key && 32 !== xx.keyCode && 13 !== xx.keyCode || (xx.preventDefault(), qp()))
        }), [Qx, qp]),
        np = (0, Zx.useCallback)((function() {
          Ox({
            type: "focus"
          })
        }), []),
        op = (0, Zx.useCallback)((function() {
          Ox({
            type: "blur"
          })
        }), []),
        Lp = (0, Zx.useCallback)((function() {
          qx || (! function() {
            var xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window.navigator.userAgent;
            return function(xx) {
              return -1 !== xx.indexOf("MSIE") || -1 !== xx.indexOf("Trident/")
            }(xx) || function(xx) {
              return -1 !== xx.indexOf("Edge/")
            }(xx)
          }() ? qp() : setTimeout(qp, 0))
        }), [qx, qp]),
        Tp = function(xx) {
          return Px ? null : xx
        },
        Cp = function(xx) {
          return hx ? null : Tp(xx)
        },
        Hp = function(xx) {
          return nx ? null : Tp(xx)
        },
        Bp = function(xx) {
          ox && xx.stopPropagation()
        },
        ep = (0, Zx.useMemo)((function() {
          return function() {
            var xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
              px = xx.refKey,
              gx = void 0 === px ? "ref" : px,
              Zx = xx.role,
              Ux = xx.onKeyDown,
              bx = xx.onFocus,
              Fx = xx.onBlur,
              fx = xx.onClick,
              zx = xx.onDragEnter,
              kx = xx.onDragOver,
              sx = xx.onDragLeave,
              ax = xx.onDrop,
              wx = zp(xx, xp);
            return Fp(Fp(fp({
              onKeyDown: Cp(mx(Ux, hp)),
              onFocus: Cp(mx(bx, np)),
              onBlur: Cp(mx(Fx, op)),
              onClick: Tp(mx(fx, Lp)),
              onDragEnter: Hp(mx(zx, Ip)),
              onDragOver: Hp(mx(kx, cp)),
              onDragLeave: Hp(mx(sx, vp)),
              onDrop: Hp(mx(ax, Yp)),
              role: "string" === typeof Zx && "" !== Zx ? Zx : "presentation"
            }, gx, Qx), Px || hx ? {} : {
              tabIndex: 0
            }), wx)
          }
        }), [Qx, hp, np, op, Lp, Ip, cp, vp, Yp, hx, nx, Px]),
        Xp = (0, Zx.useCallback)((function(xx) {
          xx.stopPropagation()
        }), []),
        yp = (0, Zx.useMemo)((function() {
          return function() {
            var xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
              px = xx.refKey,
              gx = void 0 === px ? "ref" : px,
              Zx = xx.onChange,
              Px = xx.onClick,
              Ux = zp(xx, pp);
            return Fp(Fp({}, fp({
              accept: Xx,
              multiple: fx,
              type: "file",
              style: {
                display: "none"
              },
              onChange: Tp(mx(Zx, Yp)),
              onClick: Tp(mx(Px, Xp)),
              tabIndex: -1
            }, gx, Kx)), Ux)
          }
        }), [Kx, gx, fx, Yp, Px]);
      return Fp(Fp({}, tx), {}, {
        rC: Rx && !Px,
        getRootProps: ep,
        getInputProps: yp,
        rootRef: Qx,
        inputRef: Kx,
        open: Tp(qp)
      })
    }

    function Np(xx, px) {
      switch (px.type) {
        case "focus":
          return Fp(Fp({}, xx), {}, {
            rC: !0
          });
        case "blur":
          return Fp(Fp({}, xx), {}, {
            rC: !1
          });
        case "openDialog":
          return Fp(Fp({}, ap), {}, {
            isFileDialogActive: !0
          });
        case "closeDialog":
          return Fp(Fp({}, xx), {}, {
            isFileDialogActive: !1
          });
        case "setDraggedFiles":
          return Fp(Fp({}, xx), {}, {
            isDragActive: px.isDragActive,
            isDragAccept: px.isDragAccept,
            isDragReject: px.isDragReject
          });
        case "setFiles":
          return Fp(Fp({}, xx), {}, {
            acceptedFiles: px.acceptedFiles,
            fileRejections: px.fileRejections
          });
        case "reset":
          return Fp({}, ap);
        default:
          return xx
      }
    }

    function lp() {}
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);