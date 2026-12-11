export const id = 142;
export const ids = [142];
export const modules = {
  7375: (xx, Ex) => {
    Ex.d = function(xx, Ex) {
      if (xx && Ex) {
        var Hx = Array.isArray(Ex) ? Ex : Ex.split(","),
          Kx = xx.name || "",
          rx = (xx.type || "").toLowerCase(),
          vx = rx.replace(/\/.*$/, "");
        return Hx.some((function(xx) {
          var Ex = xx.trim().toLowerCase();
          return "." === Ex.charAt(0) ? Kx.toLowerCase().endsWith(Ex) : Ex.endsWith("/*") ? vx === Ex.replace(/\/.*$/, "") : rx === Ex
        }))
      }
      return !0
    }
  },
  7351: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => PE
    });
    var Kx = Hx(76),
      rx = Hx(7360),
      vx = Hx.n(rx);

    function Bx(xx, Ex, Hx, Kx) {
      return new(Hx || (Hx = Promise))((function(rx, vx) {
        function Bx(xx) {
          try {
            fx(Kx.next(xx))
          } catch (Ex) {
            vx(Ex)
          }
        }

        function ox(xx) {
          try {
            fx(Kx.throw(xx))
          } catch (Ex) {
            vx(Ex)
          }
        }

        function fx(xx) {
          var Ex;
          xx.done ? rx(xx.value) : (Ex = xx.value, Ex instanceof Hx ? Ex : new Hx((function(xx) {
            xx(Ex)
          }))).then(Bx, ox)
        }
        fx((Kx = Kx.apply(xx, Ex || [])).next())
      }))
    }

    function ox(xx, Ex) {
      var Hx, Kx, rx, vx, Bx = {
        label: 0,
        sent: function() {
          if (1 & rx[0]) throw rx[1];
          return rx[1]
        },
        trys: [],
        ops: []
      };
      return vx = {
        next: ox(0),
        throw: ox(1),
        return: ox(2)
      }, "function" === typeof Symbol && (vx[Symbol.iterator] = function() {
        return this
      }), vx;

      function ox(ox) {
        return function(fx) {
          return function(ox) {
            if (Hx) throw new TypeError("Generator is already executing.");
            for (; vx && (vx = 0, ox[0] && (Bx = 0)), Bx;) try {
              if (Hx = 1, Kx && (rx = 2 & ox[0] ? Kx.return : ox[0] ? Kx.throw || ((rx = Kx.return) && rx.call(Kx), 0) : Kx.next) && !(rx = rx.call(Kx, ox[1])).done) return rx;
              switch (Kx = 0, rx && (ox = [2 & ox[0], rx.value]), ox[0]) {
                case 0:
                case 1:
                  rx = ox;
                  break;
                case 4:
                  return Bx.label++, {
                    value: ox[1],
                    done: !1
                  };
                case 5:
                  Bx.label++, Kx = ox[1], ox = [0];
                  continue;
                case 7:
                  ox = Bx.ops.pop(), Bx.trys.pop();
                  continue;
                default:
                  if (!(rx = (rx = Bx.trys).length > 0 && rx[rx.length - 1]) && (6 === ox[0] || 2 === ox[0])) {
                    Bx = 0;
                    continue
                  }
                  if (3 === ox[0] && (!rx || ox[1] > rx[0] && ox[1] < rx[3])) {
                    Bx.label = ox[1];
                    break
                  }
                  if (6 === ox[0] && Bx.label < rx[1]) {
                    Bx.label = rx[1], rx = ox;
                    break
                  }
                  if (rx && Bx.label < rx[2]) {
                    Bx.label = rx[2], Bx.ops.push(ox);
                    break
                  }
                  rx[2] && Bx.ops.pop(), Bx.trys.pop();
                  continue
              }
              ox = Ex.call(xx, Bx)
            } catch (fx) {
              ox = [6, fx], Kx = 0
            } finally {
              Hx = rx = 0
            }
            if (5 & ox[0]) throw ox[1];
            return {
              value: ox[0] ? ox[1] : void 0,
              done: !0
            }
          }([ox, fx])
        }
      }
    }
    Object.create;

    function fx(xx, Ex) {
      var Hx = "function" === typeof Symbol && xx[Symbol.iterator];
      if (!Hx) return xx;
      var Kx, rx, vx = Hx.call(xx),
        Bx = [];
      try {
        for (;
          (void 0 === Ex || Ex-- > 0) && !(Kx = vx.next()).done;) Bx.push(Kx.value)
      } catch (ox) {
        rx = {
          error: ox
        }
      } finally {
        try {
          Kx && !Kx.done && (Hx = vx.return) && Hx.call(vx)
        } finally {
          if (rx) throw rx.error
        }
      }
      return Bx
    }

    function cx(xx, Ex, Hx) {
      if (Hx || 2 === arguments.length)
        for (var Kx, rx = 0, vx = Ex.length; rx < vx; rx++) !Kx && rx in Ex || (Kx || (Kx = Array.prototype.slice.call(Ex, 0, rx)), Kx[rx] = Ex[rx]);
      return xx.concat(Kx || Array.prototype.slice.call(Ex))
    }
    Object.create;
    "function" === typeof SuppressedError && SuppressedError;
    var Tx = new Map([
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
      ["TT", "application/vnd.ms-outlook"]
    ]);

    function px(xx, Ex) {
      var Hx = function(xx) {
        var Ex = xx.name;
        if (Ex && -1 !== Ex.lastIndexOf(".") && !xx.type) {
          var Hx = Ex.split(".").pop().toLowerCase(),
            Kx = Tx.get(Hx);
          Kx && Object.defineProperty(xx, "type", {
            value: Kx,
            writable: !1,
            configurable: !1,
            enumerable: !0
          })
        }
        return xx
      }(xx);
      if ("string" !== typeof Hx.path) {
        var Kx = xx.webkitRelativePath;
        Object.defineProperty(Hx, "path", {
          value: "string" === typeof Ex ? Ex : "string" === typeof Kx && Kx.length > 0 ? Kx : xx.name,
          writable: !1,
          configurable: !1,
          enumerable: !0
        })
      }
      return Hx
    }
    var hx = [".DS_Store", "Thumbs.db"];

    function Px(xx) {
      return "object" === typeof xx && null !== xx
    }

    function Zx(xx) {
      return dx(xx.target.files).map((function(xx) {
        return px(xx)
      }))
    }

    function jx(xx) {
      return Bx(this, void 0, void 0, (function() {
        return ox(this, (function(Ex) {
          switch (Ex.label) {
            case 0:
              return [4, Promise.all(xx.map((function(xx) {
                return xx.getFile()
              })))];
            case 1:
              return [2, Ex.sent().map((function(xx) {
                return px(xx)
              }))]
          }
        }))
      }))
    }

    function Yx(xx, Ex) {
      return Bx(this, void 0, void 0, (function() {
        var Hx;
        return ox(this, (function(Kx) {
          switch (Kx.label) {
            case 0:
              return xx.items ? (Hx = dx(xx.items).filter((function(xx) {
                return "file" === xx.kind
              })), "drop" !== Ex ? [2, Hx] : [4, Promise.all(Hx.map(Gx))]) : [3, 2];
            case 1:
              return [2, Sx(ux(Kx.sent()))];
            case 2:
              return [2, Sx(dx(xx.files).map((function(xx) {
                return px(xx)
              })))]
          }
        }))
      }))
    }

    function Sx(xx) {
      return xx.filter((function(xx) {
        return -1 === hx.indexOf(xx.name)
      }))
    }

    function dx(xx) {
      if (null === xx) return [];
      for (var Ex = [], Hx = 0; Hx < xx.length; Hx++) {
        var Kx = xx[Hx];
        Ex.push(Kx)
      }
      return Ex
    }

    function Gx(xx) {
      if ("function" !== typeof xx.webkitGetAsEntry) return ax(xx);
      var Ex = xx.webkitGetAsEntry();
      return Ex && Ex.isDirectory ? tx(Ex) : ax(xx)
    }

    function ux(xx) {
      return xx.reduce((function(xx, Ex) {
        return cx(cx([], fx(xx), !1), fx(Array.isArray(Ex) ? ux(Ex) : [Ex]), !1)
      }), [])
    }

    function ax(xx) {
      var Ex = xx.getAsFile();
      if (!Ex) return Promise.reject("".concat(xx, " is not a File"));
      var Hx = px(Ex);
      return Promise.resolve(Hx)
    }

    function Rx(xx) {
      return Bx(this, void 0, void 0, (function() {
        return ox(this, (function(Ex) {
          return [2, xx.isDirectory ? tx(xx) : Ax(xx)]
        }))
      }))
    }

    function tx(xx) {
      var Ex = xx.createReader();
      return new Promise((function(xx, Hx) {
        var Kx = [];
        ! function rx() {
          var vx = this;
          Ex.readEntries((function(Ex) {
            return Bx(vx, void 0, void 0, (function() {
              var vx, Bx, fx;
              return ox(this, (function(ox) {
                switch (ox.label) {
                  case 0:
                    if (Ex.length) return [3, 5];
                    ox.label = 1;
                  case 1:
                    return ox.trys.push([1, 3, , 4]), [4, Promise.all(Kx)];
                  case 2:
                    return vx = ox.sent(), xx(vx), [3, 4];
                  case 3:
                    return Bx = ox.sent(), Hx(Bx), [3, 4];
                  case 4:
                    return [3, 6];
                  case 5:
                    fx = Promise.all(Ex.map(Rx)), Kx.push(fx), rx(), ox.label = 6;
                  case 6:
                    return [2]
                }
              }))
            }))
          }), (function(xx) {
            Hx(xx)
          }))
        }()
      }))
    }

    function Ax(xx) {
      return Bx(this, void 0, void 0, (function() {
        return ox(this, (function(Ex) {
          return [2, new Promise((function(Ex, Hx) {
            xx.file((function(Hx) {
              var Kx = px(Hx, xx.fullPath);
              Ex(Kx)
            }), (function(xx) {
              Hx(xx)
            }))
          }))]
        }))
      }))
    }
    var bx = Hx(7375);

    function Qx(xx) {
      return function(xx) {
        if (Array.isArray(xx)) return qx(xx)
      }(xx) || function(xx) {
        if ("undefined" !== typeof Symbol && null != xx[Symbol.iterator] || null != xx["@@iterator"]) return Array.from(xx)
      }(xx) || Xx(xx) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function nx(xx, Ex) {
      var Hx = Object.keys(xx);
      if (Object.getOwnPropertySymbols) {
        var Kx = Object.getOwnPropertySymbols(xx);
        Ex && (Kx = Kx.filter((function(Ex) {
          return Object.getOwnPropertyDescriptor(xx, Ex).enumerable
        }))), Hx.push.apply(Hx, Kx)
      }
      return Hx
    }

    function wx(xx) {
      for (var Ex = 1; Ex < arguments.length; Ex++) {
        var Hx = null != arguments[Ex] ? arguments[Ex] : {};
        Ex % 2 ? nx(Object(Hx), !0).forEach((function(Ex) {
          Dx(xx, Ex, Hx[Ex])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(xx, Object.getOwnPropertyDescriptors(Hx)) : nx(Object(Hx)).forEach((function(Ex) {
          Object.defineProperty(xx, Ex, Object.getOwnPropertyDescriptor(Hx, Ex))
        }))
      }
      return xx
    }

    function Dx(xx, Ex, Hx) {
      return Ex in xx ? Object.defineProperty(xx, Ex, {
        value: Hx,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : xx[Ex] = Hx, xx
    }

    function Fx(xx, Ex) {
      return function(xx) {
        if (Array.isArray(xx)) return xx
      }(xx) || function(xx, Ex) {
        var Hx = null == xx ? null : "undefined" !== typeof Symbol && xx[Symbol.iterator] || xx["@@iterator"];
        if (null == Hx) return;
        var Kx, rx, vx = [],
          Bx = !0,
          ox = !1;
        try {
          for (Hx = Hx.call(xx); !(Bx = (Kx = Hx.next()).done) && (vx.push(Kx.value), !Ex || vx.length !== Ex); Bx = !0);
        } catch (fx) {
          ox = !0, rx = fx
        } finally {
          try {
            Bx || null == Hx.return || Hx.return()
          } finally {
            if (ox) throw rx
          }
        }
        return vx
      }(xx, Ex) || Xx(xx, Ex) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Xx(xx, Ex) {
      if (xx) {
        if ("string" === typeof xx) return qx(xx, Ex);
        var Hx = Object.prototype.toString.call(xx).slice(8, -1);
        return "Object" === Hx && xx.constructor && (Hx = xx.constructor.name), "Map" === Hx || "Set" === Hx ? Array.from(xx) : "Arguments" === Hx || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Hx) ? qx(xx, Ex) : void 0
      }
    }

    function qx(xx, Ex) {
      (null == Ex || Ex > xx.length) && (Ex = xx.length);
      for (var Hx = 0, Kx = new Array(Ex); Hx < Ex; Hx++) Kx[Hx] = xx[Hx];
      return Kx
    }
    var gx = "file-invalid-type",
      Vx = "file-too-large",
      Ix = "file-too-small",
      lx = "too-many-files",
      yx = function(xx) {
        xx = Array.isArray(xx) && 1 === xx.length ? xx[0] : xx;
        var Ex = Array.isArray(xx) ? "one of ".concat(xx.join(", ")) : xx;
        return {
          code: gx,
          message: "File type must be ".concat(Ex)
        }
      },
      Ux = function(xx) {
        return {
          code: Vx,
          message: "File is larger than ".concat(xx, " ").concat(1 === xx ? "byte" : "bytes")
        }
      },
      kx = function(xx) {
        return {
          code: Ix,
          message: "File is smaller than ".concat(xx, " ").concat(1 === xx ? "byte" : "bytes")
        }
      },
      Mx = {
        code: lx,
        message: "Too many files"
      };

    function Jx(xx, Ex) {
      var Hx = "application/x-moz-file" === xx.type || (0, bx.d)(xx, Ex);
      return [Hx, Hx ? null : yx(Ex)]
    }

    function ex(xx, Ex, Hx) {
      if (mx(xx.size))
        if (mx(Ex) && mx(Hx)) {
          if (xx.size > Hx) return [!1, Ux(Hx)];
          if (xx.size < Ex) return [!1, kx(Ex)]
        } else {
          if (mx(Ex) && xx.size < Ex) return [!1, kx(Ex)];
          if (mx(Hx) && xx.size > Hx) return [!1, Ux(Hx)]
        } return [!0, null]
    }

    function mx(xx) {
      return void 0 !== xx && null !== xx
    }

    function Lx(xx) {
      return "function" === typeof xx.isPropagationStopped ? xx.isPropagationStopped() : "undefined" !== typeof xx.cancelBubble && xx.cancelBubble
    }

    function Ox(xx) {
      return xx.dataTransfer ? Array.prototype.some.call(xx.dataTransfer.types, (function(xx) {
        return "Files" === xx || "application/x-moz-file" === xx
      })) : !!xx.target && !!xx.target.files
    }

    function Wx(xx) {
      xx.preventDefault()
    }

    function ix() {
      for (var xx = arguments.length, Ex = new Array(xx), Hx = 0; Hx < xx; Hx++) Ex[Hx] = arguments[Hx];
      return function(xx) {
        for (var Hx = arguments.length, Kx = new Array(Hx > 1 ? Hx - 1 : 0), rx = 1; rx < Hx; rx++) Kx[rx - 1] = arguments[rx];
        return Ex.some((function(Ex) {
          return !Lx(xx) && Ex && Ex.apply(void 0, [xx].concat(Kx)), Lx(xx)
        }))
      }
    }

    function zx(xx) {
      return "audio/*" === xx || "video/*" === xx || "image/*" === xx || "text/*" === xx || /\w+\/[-+.\w]+/g.test(xx)
    }

    function Nx(xx) {
      return /^.*\.[\w]+$/.test(xx)
    }
    var Cx = ["children"],
      sx = ["open"],
      xE = ["refKey", "role", "onKeyDown", "onFocus", "onBlur", "onClick", "onDragEnter", "onDragOver", "onDragLeave", "onDrop"],
      EE = ["refKey", "onChange", "onClick"];

    function HE(xx) {
      return function(xx) {
        if (Array.isArray(xx)) return vE(xx)
      }(xx) || function(xx) {
        if ("undefined" !== typeof Symbol && null != xx[Symbol.iterator] || null != xx["@@iterator"]) return Array.from(xx)
      }(xx) || rE(xx) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function KE(xx, Ex) {
      return function(xx) {
        if (Array.isArray(xx)) return xx
      }(xx) || function(xx, Ex) {
        var Hx = null == xx ? null : "undefined" !== typeof Symbol && xx[Symbol.iterator] || xx["@@iterator"];
        if (null == Hx) return;
        var Kx, rx, vx = [],
          Bx = !0,
          ox = !1;
        try {
          for (Hx = Hx.call(xx); !(Bx = (Kx = Hx.next()).done) && (vx.push(Kx.value), !Ex || vx.length !== Ex); Bx = !0);
        } catch (fx) {
          ox = !0, rx = fx
        } finally {
          try {
            Bx || null == Hx.return || Hx.return()
          } finally {
            if (ox) throw rx
          }
        }
        return vx
      }(xx, Ex) || rE(xx, Ex) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function rE(xx, Ex) {
      if (xx) {
        if ("string" === typeof xx) return vE(xx, Ex);
        var Hx = Object.prototype.toString.call(xx).slice(8, -1);
        return "Object" === Hx && xx.constructor && (Hx = xx.constructor.name), "Map" === Hx || "Set" === Hx ? Array.from(xx) : "Arguments" === Hx || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Hx) ? vE(xx, Ex) : void 0
      }
    }

    function vE(xx, Ex) {
      (null == Ex || Ex > xx.length) && (Ex = xx.length);
      for (var Hx = 0, Kx = new Array(Ex); Hx < Ex; Hx++) Kx[Hx] = xx[Hx];
      return Kx
    }

    function BE(xx, Ex) {
      var Hx = Object.keys(xx);
      if (Object.getOwnPropertySymbols) {
        var Kx = Object.getOwnPropertySymbols(xx);
        Ex && (Kx = Kx.filter((function(Ex) {
          return Object.getOwnPropertyDescriptor(xx, Ex).enumerable
        }))), Hx.push.apply(Hx, Kx)
      }
      return Hx
    }

    function oE(xx) {
      for (var Ex = 1; Ex < arguments.length; Ex++) {
        var Hx = null != arguments[Ex] ? arguments[Ex] : {};
        Ex % 2 ? BE(Object(Hx), !0).forEach((function(Ex) {
          fE(xx, Ex, Hx[Ex])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(xx, Object.getOwnPropertyDescriptors(Hx)) : BE(Object(Hx)).forEach((function(Ex) {
          Object.defineProperty(xx, Ex, Object.getOwnPropertyDescriptor(Hx, Ex))
        }))
      }
      return xx
    }

    function fE(xx, Ex, Hx) {
      return Ex in xx ? Object.defineProperty(xx, Ex, {
        value: Hx,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : xx[Ex] = Hx, xx
    }

    function cE(xx, Ex) {
      if (null == xx) return {};
      var Hx, Kx, rx = function(xx, Ex) {
        if (null == xx) return {};
        var Hx, Kx, rx = {},
          vx = Object.keys(xx);
        for (Kx = 0; Kx < vx.length; Kx++) Hx = vx[Kx], Ex.indexOf(Hx) >= 0 || (rx[Hx] = xx[Hx]);
        return rx
      }(xx, Ex);
      if (Object.getOwnPropertySymbols) {
        var vx = Object.getOwnPropertySymbols(xx);
        for (Kx = 0; Kx < vx.length; Kx++) Hx = vx[Kx], Ex.indexOf(Hx) >= 0 || Object.prototype.propertyIsEnumerable.call(xx, Hx) && (rx[Hx] = xx[Hx])
      }
      return rx
    }
    var TE = (0, Kx.forwardRef)((function(xx, Ex) {
      var Hx = xx.children,
        rx = PE(cE(xx, Cx)),
        vx = rx.open,
        Bx = cE(rx, sx);
      return (0, Kx.useImperativeHandle)(Ex, (function() {
        return {
          open: vx
        }
      }), [vx]), Kx.createElement(Kx.Fragment, null, Hx(oE(oE({}, Bx), {}, {
        open: vx
      })))
    }));
    TE.displayName = "Dropzone";
    var pE = {
      disabled: !1,
      getFilesFromEvent: function(xx) {
        return Bx(this, void 0, void 0, (function() {
          return ox(this, (function(Ex) {
            return Px(xx) && Px(xx.dataTransfer) ? [2, Yx(xx.dataTransfer, xx.type)] : function(xx) {
              return Px(xx) && Px(xx.target)
            }(xx) ? [2, Zx(xx)] : Array.isArray(xx) && xx.every((function(xx) {
              return "getFile" in xx && "function" === typeof xx.getFile
            })) ? [2, jx(xx)] : [2, []]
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
    TE.defaultProps = pE, TE.propTypes = {
      children: vx().func,
      accept: vx().objectOf(vx().arrayOf(vx().string)),
      multiple: vx().bool,
      preventDropOnDocument: vx().bool,
      noClick: vx().bool,
      noKeyboard: vx().bool,
      noDrag: vx().bool,
      noDragEventsBubbling: vx().bool,
      minSize: vx().number,
      maxSize: vx().number,
      maxFiles: vx().number,
      disabled: vx().bool,
      getFilesFromEvent: vx().func,
      onFileDialogCancel: vx().func,
      onFileDialogOpen: vx().func,
      useFsAccessApi: vx().bool,
      autoFocus: vx().bool,
      onDragEnter: vx().func,
      onDragLeave: vx().func,
      onDragOver: vx().func,
      onDrop: vx().func,
      onDropAccepted: vx().func,
      onDropRejected: vx().func,
      onError: vx().func,
      validator: vx().func
    };
    var hE = {
      nD: !1,
      isFileDialogActive: !1,
      isDragActive: !1,
      isDragAccept: !1,
      isDragReject: !1,
      acceptedFiles: [],
      fileRejections: []
    };

    function PE() {
      var xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        Ex = oE(oE({}, pE), xx),
        Hx = Ex.accept,
        rx = Ex.disabled,
        vx = Ex.getFilesFromEvent,
        Bx = Ex.maxSize,
        ox = Ex.minSize,
        fx = Ex.multiple,
        cx = Ex.maxFiles,
        Tx = Ex.onDragEnter,
        px = Ex.onDragLeave,
        hx = Ex.onDragOver,
        Px = Ex.onDrop,
        Zx = Ex.onDropAccepted,
        jx = Ex.onDropRejected,
        Yx = Ex.onFileDialogCancel,
        Sx = Ex.onFileDialogOpen,
        dx = Ex.useFsAccessApi,
        Gx = Ex.autoFocus,
        ux = Ex.preventDropOnDocument,
        ax = Ex.noClick,
        Rx = Ex.noKeyboard,
        tx = Ex.noDrag,
        Ax = Ex.noDragEventsBubbling,
        bx = Ex.onError,
        nx = Ex.validator,
        Xx = (0, Kx.useMemo)((function() {
          return function(xx) {
            if (mx(xx)) return Object.entries(xx).reduce((function(xx, Ex) {
              var Hx = Fx(Ex, 2),
                Kx = Hx[0],
                rx = Hx[1];
              return [].concat(Qx(xx), [Kx], Qx(rx))
            }), []).filter((function(xx) {
              return zx(xx) || Nx(xx)
            })).join(",")
          }(Hx)
        }), [Hx]),
        qx = (0, Kx.useMemo)((function() {
          return function(xx) {
            return mx(xx) ? [{
              description: "Files",
              accept: Object.entries(xx).filter((function(xx) {
                var Ex = Fx(xx, 2),
                  Hx = Ex[0],
                  Kx = Ex[1],
                  rx = !0;
                return zx(Hx) || (console.warn('Skipped "'.concat(Hx, '" because it is not a valid MIME type. Check https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types/Common_types for a list of valid MIME types.')), rx = !1), Array.isArray(Kx) && Kx.every(Nx) || (console.warn('Skipped "'.concat(Hx, '" because an invalid file extension was provided.')), rx = !1), rx
              })).reduce((function(xx, Ex) {
                var Hx = Fx(Ex, 2),
                  Kx = Hx[0],
                  rx = Hx[1];
                return wx(wx({}, xx), {}, Dx({}, Kx, rx))
              }), {})
            }] : xx
          }(Hx)
        }), [Hx]),
        gx = (0, Kx.useMemo)((function() {
          return "function" === typeof Sx ? Sx : jE
        }), [Sx]),
        Vx = (0, Kx.useMemo)((function() {
          return "function" === typeof Yx ? Yx : jE
        }), [Yx]),
        Ix = (0, Kx.useRef)(null),
        lx = (0, Kx.useRef)(null),
        yx = KE((0, Kx.useReducer)(ZE, hE), 2),
        Ux = yx[0],
        kx = yx[1],
        Cx = Ux.nD,
        sx = Ux.isFileDialogActive,
        rE = (0, Kx.useRef)("undefined" !== typeof window && window.isSecureContext && dx && "showOpenFilePicker" in window),
        vE = function() {
          !rE.current && sx && setTimeout((function() {
            lx.current && (lx.current.files.length || (kx({
              type: "closeDialog"
            }), Vx()))
          }), 300)
        };
      (0, Kx.useEffect)((function() {
        return window.addEventListener("focus", vE, !1),
          function() {
            window.removeEventListener("focus", vE, !1)
          }
      }), [lx, sx, Vx, rE]);
      var BE = (0, Kx.useRef)([]),
        TE = function(xx) {
          Ix.current && Ix.current.contains(xx.target) || (xx.preventDefault(), BE.current = [])
        };
      (0, Kx.useEffect)((function() {
        return ux && (document.addEventListener("dragover", Wx, !1), document.addEventListener("drop", TE, !1)),
          function() {
            ux && (document.removeEventListener("dragover", Wx), document.removeEventListener("drop", TE))
          }
      }), [Ix, ux]), (0, Kx.useEffect)((function() {
        return !rx && Gx && Ix.current && Ix.current.focus(),
          function() {}
      }), [Ix, Gx, rx]);
      var PE = (0, Kx.useCallback)((function(xx) {
          bx ? bx(xx) : console.error(xx)
        }), [bx]),
        YE = (0, Kx.useCallback)((function(xx) {
          xx.preventDefault(), xx.persist(), DE(xx), BE.current = [].concat(HE(BE.current), [xx.target]), Ox(xx) && Promise.resolve(vx(xx)).then((function(Ex) {
            if (!Lx(xx) || Ax) {
              var Hx = Ex.length,
                Kx = Hx > 0 && function(xx) {
                  var Ex = xx.files,
                    Hx = xx.accept,
                    Kx = xx.minSize,
                    rx = xx.maxSize,
                    vx = xx.multiple,
                    Bx = xx.maxFiles,
                    ox = xx.validator;
                  return !(!vx && Ex.length > 1 || vx && Bx >= 1 && Ex.length > Bx) && Ex.every((function(xx) {
                    var Ex = Fx(Jx(xx, Hx), 1)[0],
                      vx = Fx(ex(xx, Kx, rx), 1)[0],
                      Bx = ox ? ox(xx) : null;
                    return Ex && vx && !Bx
                  }))
                }({
                  files: Ex,
                  accept: Xx,
                  minSize: ox,
                  maxSize: Bx,
                  multiple: fx,
                  maxFiles: cx,
                  validator: nx
                });
              kx({
                isDragAccept: Kx,
                isDragReject: Hx > 0 && !Kx,
                isDragActive: !0,
                type: "setDraggedFiles"
              }), Tx && Tx(xx)
            }
          })).catch((function(xx) {
            return PE(xx)
          }))
        }), [vx, Tx, PE, Ax, Xx, ox, Bx, fx, cx, nx]),
        SE = (0, Kx.useCallback)((function(xx) {
          xx.preventDefault(), xx.persist(), DE(xx);
          var Ex = Ox(xx);
          if (Ex && xx.dataTransfer) try {
            xx.dataTransfer.dropEffect = "copy"
          } catch (Hx) {}
          return Ex && hx && hx(xx), !1
        }), [hx, Ax]),
        dE = (0, Kx.useCallback)((function(xx) {
          xx.preventDefault(), xx.persist(), DE(xx);
          var Ex = BE.current.filter((function(xx) {
              return Ix.current && Ix.current.contains(xx)
            })),
            Hx = Ex.indexOf(xx.target); - 1 !== Hx && Ex.splice(Hx, 1), BE.current = Ex, Ex.length > 0 || (kx({
            type: "setDraggedFiles",
            isDragActive: !1,
            isDragAccept: !1,
            isDragReject: !1
          }), Ox(xx) && px && px(xx))
        }), [Ix, px, Ax]),
        GE = (0, Kx.useCallback)((function(xx, Ex) {
          var Hx = [],
            Kx = [];
          xx.forEach((function(xx) {
            var Ex = KE(Jx(xx, Xx), 2),
              rx = Ex[0],
              vx = Ex[1],
              fx = KE(ex(xx, ox, Bx), 2),
              cx = fx[0],
              Tx = fx[1],
              px = nx ? nx(xx) : null;
            if (rx && cx && !px) Hx.push(xx);
            else {
              var hx = [vx, Tx];
              px && (hx = hx.concat(px)), Kx.push({
                file: xx,
                errors: hx.filter((function(xx) {
                  return xx
                }))
              })
            }
          })), (!fx && Hx.length > 1 || fx && cx >= 1 && Hx.length > cx) && (Hx.forEach((function(xx) {
            Kx.push({
              file: xx,
              errors: [Mx]
            })
          })), Hx.splice(0)), kx({
            acceptedFiles: Hx,
            fileRejections: Kx,
            type: "setFiles"
          }), Px && Px(Hx, Kx, Ex), Kx.length > 0 && jx && jx(Kx, Ex), Hx.length > 0 && Zx && Zx(Hx, Ex)
        }), [kx, fx, Xx, ox, Bx, cx, Px, Zx, jx, nx]),
        uE = (0, Kx.useCallback)((function(xx) {
          xx.preventDefault(), xx.persist(), DE(xx), BE.current = [], Ox(xx) && Promise.resolve(vx(xx)).then((function(Ex) {
            Lx(xx) && !Ax || GE(Ex, xx)
          })).catch((function(xx) {
            return PE(xx)
          })), kx({
            type: "reset"
          })
        }), [vx, GE, PE, Ax]),
        aE = (0, Kx.useCallback)((function() {
          if (rE.current) {
            kx({
              type: "openDialog"
            }), gx();
            var xx = {
              multiple: fx,
              types: qx
            };
            window.showOpenFilePicker(xx).then((function(xx) {
              return vx(xx)
            })).then((function(xx) {
              GE(xx, null), kx({
                type: "closeDialog"
              })
            })).catch((function(xx) {
              var Ex;
              (Ex = xx) instanceof DOMException && ("AbortError" === Ex.name || Ex.code === Ex.ABORT_ERR) ? (Vx(xx), kx({
                type: "closeDialog"
              })) : ! function(xx) {
                return xx instanceof DOMException && ("SecurityError" === xx.name || xx.code === xx.SECURITY_ERR)
              }(xx) ? PE(xx) : (rE.current = !1, lx.current ? (lx.current.value = null, lx.current.click()) : PE(new Error("Cannot open the file picker because the https://developer.mozilla.org/en-US/docs/Web/API/File_System_Access_API is not supported and no <input> was provided.")))
            }))
          } else lx.current && (kx({
            type: "openDialog"
          }), gx(), lx.current.value = null, lx.current.click())
        }), [kx, gx, Vx, dx, GE, PE, qx, fx]),
        RE = (0, Kx.useCallback)((function(xx) {
          Ix.current && Ix.current.isEqualNode(xx.target) && (" " !== xx.key && "Enter" !== xx.key && 32 !== xx.keyCode && 13 !== xx.keyCode || (xx.preventDefault(), aE()))
        }), [Ix, aE]),
        tE = (0, Kx.useCallback)((function() {
          kx({
            type: "focus"
          })
        }), []),
        AE = (0, Kx.useCallback)((function() {
          kx({
            type: "blur"
          })
        }), []),
        bE = (0, Kx.useCallback)((function() {
          ax || (! function() {
            var xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window.navigator.userAgent;
            return function(xx) {
              return -1 !== xx.indexOf("MSIE") || -1 !== xx.indexOf("Trident/")
            }(xx) || function(xx) {
              return -1 !== xx.indexOf("Edge/")
            }(xx)
          }() ? aE() : setTimeout(aE, 0))
        }), [ax, aE]),
        QE = function(xx) {
          return rx ? null : xx
        },
        nE = function(xx) {
          return Rx ? null : QE(xx)
        },
        wE = function(xx) {
          return tx ? null : QE(xx)
        },
        DE = function(xx) {
          Ax && xx.stopPropagation()
        },
        FE = (0, Kx.useMemo)((function() {
          return function() {
            var xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
              Ex = xx.refKey,
              Hx = void 0 === Ex ? "ref" : Ex,
              Kx = xx.role,
              vx = xx.onKeyDown,
              Bx = xx.onFocus,
              ox = xx.onBlur,
              fx = xx.onClick,
              cx = xx.onDragEnter,
              Tx = xx.onDragOver,
              px = xx.onDragLeave,
              hx = xx.onDrop,
              Px = cE(xx, xE);
            return oE(oE(fE({
              onKeyDown: nE(ix(vx, RE)),
              onFocus: nE(ix(Bx, tE)),
              onBlur: nE(ix(ox, AE)),
              onClick: QE(ix(fx, bE)),
              onDragEnter: wE(ix(cx, YE)),
              onDragOver: wE(ix(Tx, SE)),
              onDragLeave: wE(ix(px, dE)),
              onDrop: wE(ix(hx, uE)),
              role: "string" === typeof Kx && "" !== Kx ? Kx : "presentation"
            }, Hx, Ix), rx || Rx ? {} : {
              tabIndex: 0
            }), Px)
          }
        }), [Ix, RE, tE, AE, bE, YE, SE, dE, uE, Rx, tx, rx]),
        XE = (0, Kx.useCallback)((function(xx) {
          xx.stopPropagation()
        }), []),
        qE = (0, Kx.useMemo)((function() {
          return function() {
            var xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
              Ex = xx.refKey,
              Hx = void 0 === Ex ? "ref" : Ex,
              Kx = xx.onChange,
              rx = xx.onClick,
              vx = cE(xx, EE);
            return oE(oE({}, fE({
              accept: Xx,
              multiple: fx,
              type: "file",
              style: {
                display: "none"
              },
              onChange: QE(ix(Kx, uE)),
              onClick: QE(ix(rx, XE)),
              tabIndex: -1
            }, Hx, lx)), vx)
          }
        }), [lx, Hx, fx, uE, rx]);
      return oE(oE({}, Ux), {}, {
        nD: Cx && !rx,
        getRootProps: FE,
        getInputProps: qE,
        rootRef: Ix,
        inputRef: lx,
        open: QE(aE)
      })
    }

    function ZE(xx, Ex) {
      switch (Ex.type) {
        case "focus":
          return oE(oE({}, xx), {}, {
            nD: !0
          });
        case "blur":
          return oE(oE({}, xx), {}, {
            nD: !1
          });
        case "openDialog":
          return oE(oE({}, hE), {}, {
            isFileDialogActive: !0
          });
        case "closeDialog":
          return oE(oE({}, xx), {}, {
            isFileDialogActive: !1
          });
        case "setDraggedFiles":
          return oE(oE({}, xx), {}, {
            isDragActive: Ex.isDragActive,
            isDragAccept: Ex.isDragAccept,
            isDragReject: Ex.isDragReject
          });
        case "setFiles":
          return oE(oE({}, xx), {}, {
            acceptedFiles: Ex.acceptedFiles,
            fileRejections: Ex.fileRejections
          });
        case "reset":
          return oE({}, hE);
        default:
          return xx
      }
    }

    function jE() {}
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);