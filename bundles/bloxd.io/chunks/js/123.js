export const id = 123;
export const ids = [123];
export const modules = {
  6177: (xx, Hx) => {
    Hx.d = function(xx, Hx) {
      if (xx && Hx) {
        var Ox = Array.isArray(Hx) ? Hx : Hx.split(","),
          rx = xx.name || "",
          Kx = (xx.type || "").toLowerCase(),
          hx = Kx.replace(/\/.*$/, "");
        return Ox.some((function(xx) {
          var Hx = xx.trim().toLowerCase();
          return "." === Hx.charAt(0) ? rx.toLowerCase().endsWith(Hx) : Hx.endsWith("/*") ? hx === Hx.replace(/\/.*$/, "") : Kx === Hx
        }))
      }
      return !0
    }
  },
  6155: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => XH
    });
    var rx = Ox(64),
      Kx = Ox(6157),
      hx = Ox.n(Kx);

    function cx(xx, Hx, Ox, rx) {
      return new(Ox || (Ox = Promise))((function(Kx, hx) {
        function cx(xx) {
          try {
            tx(rx.next(xx))
          } catch (Hx) {
            hx(Hx)
          }
        }

        function Jx(xx) {
          try {
            tx(rx.throw(xx))
          } catch (Hx) {
            hx(Hx)
          }
        }

        function tx(xx) {
          var Hx;
          xx.done ? Kx(xx.value) : (Hx = xx.value, Hx instanceof Ox ? Hx : new Ox((function(xx) {
            xx(Hx)
          }))).then(cx, Jx)
        }
        tx((rx = rx.apply(xx, Hx || [])).next())
      }))
    }

    function Jx(xx, Hx) {
      var Ox, rx, Kx, hx, cx = {
        label: 0,
        sent: function() {
          if (1 & Kx[0]) throw Kx[1];
          return Kx[1]
        },
        trys: [],
        ops: []
      };
      return hx = {
        next: Jx(0),
        throw: Jx(1),
        return: Jx(2)
      }, "function" === typeof Symbol && (hx[Symbol.iterator] = function() {
        return this
      }), hx;

      function Jx(Jx) {
        return function(tx) {
          return function(Jx) {
            if (Ox) throw new TypeError("Generator is already executing.");
            for (; hx && (hx = 0, Jx[0] && (cx = 0)), cx;) try {
              if (Ox = 1, rx && (Kx = 2 & Jx[0] ? rx.return : Jx[0] ? rx.throw || ((Kx = rx.return) && Kx.call(rx), 0) : rx.next) && !(Kx = Kx.call(rx, Jx[1])).done) return Kx;
              switch (rx = 0, Kx && (Jx = [2 & Jx[0], Kx.value]), Jx[0]) {
                case 0:
                case 1:
                  Kx = Jx;
                  break;
                case 4:
                  return cx.label++, {
                    value: Jx[1],
                    done: !1
                  };
                case 5:
                  cx.label++, rx = Jx[1], Jx = [0];
                  continue;
                case 7:
                  Jx = cx.ops.pop(), cx.trys.pop();
                  continue;
                default:
                  if (!(Kx = (Kx = cx.trys).length > 0 && Kx[Kx.length - 1]) && (6 === Jx[0] || 2 === Jx[0])) {
                    cx = 0;
                    continue
                  }
                  if (3 === Jx[0] && (!Kx || Jx[1] > Kx[0] && Jx[1] < Kx[3])) {
                    cx.label = Jx[1];
                    break
                  }
                  if (6 === Jx[0] && cx.label < Kx[1]) {
                    cx.label = Kx[1], Kx = Jx;
                    break
                  }
                  if (Kx && cx.label < Kx[2]) {
                    cx.label = Kx[2], cx.ops.push(Jx);
                    break
                  }
                  Kx[2] && cx.ops.pop(), cx.trys.pop();
                  continue
              }
              Jx = Hx.call(xx, cx)
            } catch (tx) {
              Jx = [6, tx], rx = 0
            } finally {
              Ox = Kx = 0
            }
            if (5 & Jx[0]) throw Jx[1];
            return {
              value: Jx[0] ? Jx[1] : void 0,
              done: !0
            }
          }([Jx, tx])
        }
      }
    }
    Object.create;

    function tx(xx, Hx) {
      var Ox = "function" === typeof Symbol && xx[Symbol.iterator];
      if (!Ox) return xx;
      var rx, Kx, hx = Ox.call(xx),
        cx = [];
      try {
        for (;
          (void 0 === Hx || Hx-- > 0) && !(rx = hx.next()).done;) cx.push(rx.value)
      } catch (Jx) {
        Kx = {
          error: Jx
        }
      } finally {
        try {
          rx && !rx.done && (Ox = hx.return) && Ox.call(hx)
        } finally {
          if (Kx) throw Kx.error
        }
      }
      return cx
    }

    function Sx(xx, Hx, Ox) {
      if (Ox || 2 === arguments.length)
        for (var rx, Kx = 0, hx = Hx.length; Kx < hx; Kx++) !rx && Kx in Hx || (rx || (rx = Array.prototype.slice.call(Hx, 0, Kx)), rx[Kx] = Hx[Kx]);
      return xx.concat(rx || Array.prototype.slice.call(Hx))
    }
    Object.create;
    "function" === typeof SuppressedError && SuppressedError;
    var Dx = new Map([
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
      ["Uc", "application/vnd.ms-outlook"]
    ]);

    function ox(xx, Hx) {
      var Ox = function(xx) {
        var Hx = xx.name;
        if (Hx && -1 !== Hx.lastIndexOf(".") && !xx.type) {
          var Ox = Hx.split(".").pop().toLowerCase(),
            rx = Dx.get(Ox);
          rx && Object.defineProperty(xx, "type", {
            value: rx,
            writable: !1,
            configurable: !1,
            enumerable: !0
          })
        }
        return xx
      }(xx);
      if ("string" !== typeof Ox.path) {
        var rx = xx.webkitRelativePath;
        Object.defineProperty(Ox, "path", {
          value: "string" === typeof Hx ? Hx : "string" === typeof rx && rx.length > 0 ? rx : xx.name,
          writable: !1,
          configurable: !1,
          enumerable: !0
        })
      }
      return Ox
    }
    var ix = [".DS_Store", "Thumbs.db"];

    function Xx(xx) {
      return "object" === typeof xx && null !== xx
    }

    function Ix(xx) {
      return fx(xx.target.files).map((function(xx) {
        return ox(xx)
      }))
    }

    function jx(xx) {
      return cx(this, void 0, void 0, (function() {
        return Jx(this, (function(Hx) {
          switch (Hx.label) {
            case 0:
              return [4, Promise.all(xx.map((function(xx) {
                return xx.getFile()
              })))];
            case 1:
              return [2, Hx.sent().map((function(xx) {
                return ox(xx)
              }))]
          }
        }))
      }))
    }

    function Nx(xx, Hx) {
      return cx(this, void 0, void 0, (function() {
        var Ox;
        return Jx(this, (function(rx) {
          switch (rx.label) {
            case 0:
              return xx.items ? (Ox = fx(xx.items).filter((function(xx) {
                return "file" === xx.kind
              })), "drop" !== Hx ? [2, Ox] : [4, Promise.all(Ox.map(Tx))]) : [3, 2];
            case 1:
              return [2, Ax(ax(rx.sent()))];
            case 2:
              return [2, Ax(fx(xx.files).map((function(xx) {
                return ox(xx)
              })))]
          }
        }))
      }))
    }

    function Ax(xx) {
      return xx.filter((function(xx) {
        return -1 === ix.indexOf(xx.name)
      }))
    }

    function fx(xx) {
      if (null === xx) return [];
      for (var Hx = [], Ox = 0; Ox < xx.length; Ox++) {
        var rx = xx[Ox];
        Hx.push(rx)
      }
      return Hx
    }

    function Tx(xx) {
      if ("function" !== typeof xx.webkitGetAsEntry) return Px(xx);
      var Hx = xx.webkitGetAsEntry();
      return Hx && Hx.isDirectory ? Wx(Hx) : Px(xx)
    }

    function ax(xx) {
      return xx.reduce((function(xx, Hx) {
        return Sx(Sx([], tx(xx), !1), tx(Array.isArray(Hx) ? ax(Hx) : [Hx]), !1)
      }), [])
    }

    function Px(xx) {
      var Hx = xx.getAsFile();
      if (!Hx) return Promise.reject("".concat(xx, " is not a File"));
      var Ox = ox(Hx);
      return Promise.resolve(Ox)
    }

    function zx(xx) {
      return cx(this, void 0, void 0, (function() {
        return Jx(this, (function(Hx) {
          return [2, xx.isDirectory ? Wx(xx) : Yx(xx)]
        }))
      }))
    }

    function Wx(xx) {
      var Hx = xx.createReader();
      return new Promise((function(xx, Ox) {
        var rx = [];
        ! function Kx() {
          var hx = this;
          Hx.readEntries((function(Hx) {
            return cx(hx, void 0, void 0, (function() {
              var hx, cx, tx;
              return Jx(this, (function(Jx) {
                switch (Jx.label) {
                  case 0:
                    if (Hx.length) return [3, 5];
                    Jx.label = 1;
                  case 1:
                    return Jx.trys.push([1, 3, , 4]), [4, Promise.all(rx)];
                  case 2:
                    return hx = Jx.sent(), xx(hx), [3, 4];
                  case 3:
                    return cx = Jx.sent(), Ox(cx), [3, 4];
                  case 4:
                    return [3, 6];
                  case 5:
                    tx = Promise.all(Hx.map(zx)), rx.push(tx), Kx(), Jx.label = 6;
                  case 6:
                    return [2]
                }
              }))
            }))
          }), (function(xx) {
            Ox(xx)
          }))
        }()
      }))
    }

    function Yx(xx) {
      return cx(this, void 0, void 0, (function() {
        return Jx(this, (function(Hx) {
          return [2, new Promise((function(Hx, Ox) {
            xx.file((function(Ox) {
              var rx = ox(Ox, xx.fullPath);
              Hx(rx)
            }), (function(xx) {
              Ox(xx)
            }))
          }))]
        }))
      }))
    }
    var Fx = Ox(6177);

    function ux(xx) {
      return function(xx) {
        if (Array.isArray(xx)) return mx(xx)
      }(xx) || function(xx) {
        if ("undefined" !== typeof Symbol && null != xx[Symbol.iterator] || null != xx["@@iterator"]) return Array.from(xx)
      }(xx) || Qx(xx) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function dx(xx, Hx) {
      var Ox = Object.keys(xx);
      if (Object.getOwnPropertySymbols) {
        var rx = Object.getOwnPropertySymbols(xx);
        Hx && (rx = rx.filter((function(Hx) {
          return Object.getOwnPropertyDescriptor(xx, Hx).enumerable
        }))), Ox.push.apply(Ox, rx)
      }
      return Ox
    }

    function Gx(xx) {
      for (var Hx = 1; Hx < arguments.length; Hx++) {
        var Ox = null != arguments[Hx] ? arguments[Hx] : {};
        Hx % 2 ? dx(Object(Ox), !0).forEach((function(Hx) {
          bx(xx, Hx, Ox[Hx])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(xx, Object.getOwnPropertyDescriptors(Ox)) : dx(Object(Ox)).forEach((function(Hx) {
          Object.defineProperty(xx, Hx, Object.getOwnPropertyDescriptor(Ox, Hx))
        }))
      }
      return xx
    }

    function bx(xx, Hx, Ox) {
      return Hx in xx ? Object.defineProperty(xx, Hx, {
        value: Ox,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : xx[Hx] = Ox, xx
    }

    function Mx(xx, Hx) {
      return function(xx) {
        if (Array.isArray(xx)) return xx
      }(xx) || function(xx, Hx) {
        var Ox = null == xx ? null : "undefined" !== typeof Symbol && xx[Symbol.iterator] || xx["@@iterator"];
        if (null == Ox) return;
        var rx, Kx, hx = [],
          cx = !0,
          Jx = !1;
        try {
          for (Ox = Ox.call(xx); !(cx = (rx = Ox.next()).done) && (hx.push(rx.value), !Hx || hx.length !== Hx); cx = !0);
        } catch (tx) {
          Jx = !0, Kx = tx
        } finally {
          try {
            cx || null == Ox.return || Ox.return()
          } finally {
            if (Jx) throw Kx
          }
        }
        return hx
      }(xx, Hx) || Qx(xx, Hx) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Qx(xx, Hx) {
      if (xx) {
        if ("string" === typeof xx) return mx(xx, Hx);
        var Ox = Object.prototype.toString.call(xx).slice(8, -1);
        return "Object" === Ox && xx.constructor && (Ox = xx.constructor.name), "Map" === Ox || "Set" === Ox ? Array.from(xx) : "Arguments" === Ox || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Ox) ? mx(xx, Hx) : void 0
      }
    }

    function mx(xx, Hx) {
      (null == Hx || Hx > xx.length) && (Hx = xx.length);
      for (var Ox = 0, rx = new Array(Hx); Ox < Hx; Ox++) rx[Ox] = xx[Ox];
      return rx
    }
    var sx = "file-invalid-type",
      nx = "file-too-large",
      lx = "file-too-small",
      ex = "too-many-files",
      px = function(xx) {
        xx = Array.isArray(xx) && 1 === xx.length ? xx[0] : xx;
        var Hx = Array.isArray(xx) ? "one of ".concat(xx.join(", ")) : xx;
        return {
          code: sx,
          message: "File type must be ".concat(Hx)
        }
      },
      Ex = function(xx) {
        return {
          code: nx,
          message: "File is larger than ".concat(xx, " ").concat(1 === xx ? "byte" : "bytes")
        }
      },
      Rx = function(xx) {
        return {
          code: lx,
          message: "File is smaller than ".concat(xx, " ").concat(1 === xx ? "byte" : "bytes")
        }
      },
      Ux = {
        code: ex,
        message: "Too many files"
      };

    function qx(xx, Hx) {
      var Ox = "application/x-moz-file" === xx.type || (0, Fx.d)(xx, Hx);
      return [Ox, Ox ? null : px(Hx)]
    }

    function Lx(xx, Hx, Ox) {
      if (Vx(xx.size))
        if (Vx(Hx) && Vx(Ox)) {
          if (xx.size > Ox) return [!1, Ex(Ox)];
          if (xx.size < Hx) return [!1, Rx(Hx)]
        } else {
          if (Vx(Hx) && xx.size < Hx) return [!1, Rx(Hx)];
          if (Vx(Ox) && xx.size > Ox) return [!1, Ex(Ox)]
        } return [!0, null]
    }

    function Vx(xx) {
      return void 0 !== xx && null !== xx
    }

    function wx(xx) {
      return "function" === typeof xx.isPropagationStopped ? xx.isPropagationStopped() : "undefined" !== typeof xx.cancelBubble && xx.cancelBubble
    }

    function Bx(xx) {
      return xx.dataTransfer ? Array.prototype.some.call(xx.dataTransfer.types, (function(xx) {
        return "Files" === xx || "application/x-moz-file" === xx
      })) : !!xx.target && !!xx.target.files
    }

    function Zx(xx) {
      xx.preventDefault()
    }

    function gx() {
      for (var xx = arguments.length, Hx = new Array(xx), Ox = 0; Ox < xx; Ox++) Hx[Ox] = arguments[Ox];
      return function(xx) {
        for (var Ox = arguments.length, rx = new Array(Ox > 1 ? Ox - 1 : 0), Kx = 1; Kx < Ox; Kx++) rx[Kx - 1] = arguments[Kx];
        return Hx.some((function(Hx) {
          return !wx(xx) && Hx && Hx.apply(void 0, [xx].concat(rx)), wx(xx)
        }))
      }
    }

    function Cx(xx) {
      return "audio/*" === xx || "video/*" === xx || "image/*" === xx || "text/*" === xx || /\w+\/[-+.\w]+/g.test(xx)
    }

    function kx(xx) {
      return /^.*\.[\w]+$/.test(xx)
    }
    var yx = ["children"],
      vx = ["open"],
      xH = ["refKey", "role", "onKeyDown", "onFocus", "onBlur", "onClick", "onDragEnter", "onDragOver", "onDragLeave", "onDrop"],
      HH = ["refKey", "onChange", "onClick"];

    function OH(xx) {
      return function(xx) {
        if (Array.isArray(xx)) return hH(xx)
      }(xx) || function(xx) {
        if ("undefined" !== typeof Symbol && null != xx[Symbol.iterator] || null != xx["@@iterator"]) return Array.from(xx)
      }(xx) || KH(xx) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function rH(xx, Hx) {
      return function(xx) {
        if (Array.isArray(xx)) return xx
      }(xx) || function(xx, Hx) {
        var Ox = null == xx ? null : "undefined" !== typeof Symbol && xx[Symbol.iterator] || xx["@@iterator"];
        if (null == Ox) return;
        var rx, Kx, hx = [],
          cx = !0,
          Jx = !1;
        try {
          for (Ox = Ox.call(xx); !(cx = (rx = Ox.next()).done) && (hx.push(rx.value), !Hx || hx.length !== Hx); cx = !0);
        } catch (tx) {
          Jx = !0, Kx = tx
        } finally {
          try {
            cx || null == Ox.return || Ox.return()
          } finally {
            if (Jx) throw Kx
          }
        }
        return hx
      }(xx, Hx) || KH(xx, Hx) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function KH(xx, Hx) {
      if (xx) {
        if ("string" === typeof xx) return hH(xx, Hx);
        var Ox = Object.prototype.toString.call(xx).slice(8, -1);
        return "Object" === Ox && xx.constructor && (Ox = xx.constructor.name), "Map" === Ox || "Set" === Ox ? Array.from(xx) : "Arguments" === Ox || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Ox) ? hH(xx, Hx) : void 0
      }
    }

    function hH(xx, Hx) {
      (null == Hx || Hx > xx.length) && (Hx = xx.length);
      for (var Ox = 0, rx = new Array(Hx); Ox < Hx; Ox++) rx[Ox] = xx[Ox];
      return rx
    }

    function cH(xx, Hx) {
      var Ox = Object.keys(xx);
      if (Object.getOwnPropertySymbols) {
        var rx = Object.getOwnPropertySymbols(xx);
        Hx && (rx = rx.filter((function(Hx) {
          return Object.getOwnPropertyDescriptor(xx, Hx).enumerable
        }))), Ox.push.apply(Ox, rx)
      }
      return Ox
    }

    function JH(xx) {
      for (var Hx = 1; Hx < arguments.length; Hx++) {
        var Ox = null != arguments[Hx] ? arguments[Hx] : {};
        Hx % 2 ? cH(Object(Ox), !0).forEach((function(Hx) {
          tH(xx, Hx, Ox[Hx])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(xx, Object.getOwnPropertyDescriptors(Ox)) : cH(Object(Ox)).forEach((function(Hx) {
          Object.defineProperty(xx, Hx, Object.getOwnPropertyDescriptor(Ox, Hx))
        }))
      }
      return xx
    }

    function tH(xx, Hx, Ox) {
      return Hx in xx ? Object.defineProperty(xx, Hx, {
        value: Ox,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : xx[Hx] = Ox, xx
    }

    function SH(xx, Hx) {
      if (null == xx) return {};
      var Ox, rx, Kx = function(xx, Hx) {
        if (null == xx) return {};
        var Ox, rx, Kx = {},
          hx = Object.keys(xx);
        for (rx = 0; rx < hx.length; rx++) Ox = hx[rx], Hx.indexOf(Ox) >= 0 || (Kx[Ox] = xx[Ox]);
        return Kx
      }(xx, Hx);
      if (Object.getOwnPropertySymbols) {
        var hx = Object.getOwnPropertySymbols(xx);
        for (rx = 0; rx < hx.length; rx++) Ox = hx[rx], Hx.indexOf(Ox) >= 0 || Object.prototype.propertyIsEnumerable.call(xx, Ox) && (Kx[Ox] = xx[Ox])
      }
      return Kx
    }
    var DH = (0, rx.forwardRef)((function(xx, Hx) {
      var Ox = xx.children,
        Kx = XH(SH(xx, yx)),
        hx = Kx.open,
        cx = SH(Kx, vx);
      return (0, rx.useImperativeHandle)(Hx, (function() {
        return {
          open: hx
        }
      }), [hx]), rx.createElement(rx.Fragment, null, Ox(JH(JH({}, cx), {}, {
        open: hx
      })))
    }));
    DH.displayName = "Dropzone";
    var oH = {
      disabled: !1,
      getFilesFromEvent: function(xx) {
        return cx(this, void 0, void 0, (function() {
          return Jx(this, (function(Hx) {
            return Xx(xx) && Xx(xx.dataTransfer) ? [2, Nx(xx.dataTransfer, xx.type)] : function(xx) {
              return Xx(xx) && Xx(xx.target)
            }(xx) ? [2, Ix(xx)] : Array.isArray(xx) && xx.every((function(xx) {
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
    DH.defaultProps = oH, DH.propTypes = {
      children: hx().func,
      accept: hx().objectOf(hx().arrayOf(hx().string)),
      multiple: hx().bool,
      preventDropOnDocument: hx().bool,
      noClick: hx().bool,
      noKeyboard: hx().bool,
      noDrag: hx().bool,
      noDragEventsBubbling: hx().bool,
      minSize: hx().number,
      maxSize: hx().number,
      maxFiles: hx().number,
      disabled: hx().bool,
      getFilesFromEvent: hx().func,
      onFileDialogCancel: hx().func,
      onFileDialogOpen: hx().func,
      useFsAccessApi: hx().bool,
      autoFocus: hx().bool,
      onDragEnter: hx().func,
      onDragLeave: hx().func,
      onDragOver: hx().func,
      onDrop: hx().func,
      onDropAccepted: hx().func,
      onDropRejected: hx().func,
      onError: hx().func,
      validator: hx().func
    };
    var iH = {
      WU: !1,
      isFileDialogActive: !1,
      isDragActive: !1,
      isDragAccept: !1,
      isDragReject: !1,
      acceptedFiles: [],
      fileRejections: []
    };

    function XH() {
      var xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        Hx = JH(JH({}, oH), xx),
        Ox = Hx.accept,
        Kx = Hx.disabled,
        hx = Hx.getFilesFromEvent,
        cx = Hx.maxSize,
        Jx = Hx.minSize,
        tx = Hx.multiple,
        Sx = Hx.maxFiles,
        Dx = Hx.onDragEnter,
        ox = Hx.onDragLeave,
        ix = Hx.onDragOver,
        Xx = Hx.onDrop,
        Ix = Hx.onDropAccepted,
        jx = Hx.onDropRejected,
        Nx = Hx.onFileDialogCancel,
        Ax = Hx.onFileDialogOpen,
        fx = Hx.useFsAccessApi,
        Tx = Hx.autoFocus,
        ax = Hx.preventDropOnDocument,
        Px = Hx.noClick,
        zx = Hx.noKeyboard,
        Wx = Hx.noDrag,
        Yx = Hx.noDragEventsBubbling,
        Fx = Hx.onError,
        dx = Hx.validator,
        Qx = (0, rx.useMemo)((function() {
          return function(xx) {
            if (Vx(xx)) return Object.entries(xx).reduce((function(xx, Hx) {
              var Ox = Mx(Hx, 2),
                rx = Ox[0],
                Kx = Ox[1];
              return [].concat(ux(xx), [rx], ux(Kx))
            }), []).filter((function(xx) {
              return Cx(xx) || kx(xx)
            })).join(",")
          }(Ox)
        }), [Ox]),
        mx = (0, rx.useMemo)((function() {
          return function(xx) {
            return Vx(xx) ? [{
              description: "Files",
              accept: Object.entries(xx).filter((function(xx) {
                var Hx = Mx(xx, 2),
                  Ox = Hx[0],
                  rx = Hx[1],
                  Kx = !0;
                return Cx(Ox) || (console.warn('Skipped "'.concat(Ox, '" because it is not a valid MIME type. Check https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types/Common_types for a list of valid MIME types.')), Kx = !1), Array.isArray(rx) && rx.every(kx) || (console.warn('Skipped "'.concat(Ox, '" because an invalid file extension was provided.')), Kx = !1), Kx
              })).reduce((function(xx, Hx) {
                var Ox = Mx(Hx, 2),
                  rx = Ox[0],
                  Kx = Ox[1];
                return Gx(Gx({}, xx), {}, bx({}, rx, Kx))
              }), {})
            }] : xx
          }(Ox)
        }), [Ox]),
        sx = (0, rx.useMemo)((function() {
          return "function" === typeof Ax ? Ax : jH
        }), [Ax]),
        nx = (0, rx.useMemo)((function() {
          return "function" === typeof Nx ? Nx : jH
        }), [Nx]),
        lx = (0, rx.useRef)(null),
        ex = (0, rx.useRef)(null),
        px = rH((0, rx.useReducer)(IH, iH), 2),
        Ex = px[0],
        Rx = px[1],
        yx = Ex.WU,
        vx = Ex.isFileDialogActive,
        KH = (0, rx.useRef)("undefined" !== typeof window && window.isSecureContext && fx && "showOpenFilePicker" in window),
        hH = function() {
          !KH.current && vx && setTimeout((function() {
            ex.current && (ex.current.files.length || (Rx({
              type: "closeDialog"
            }), nx()))
          }), 300)
        };
      (0, rx.useEffect)((function() {
        return window.addEventListener("focus", hH, !1),
          function() {
            window.removeEventListener("focus", hH, !1)
          }
      }), [ex, vx, nx, KH]);
      var cH = (0, rx.useRef)([]),
        DH = function(xx) {
          lx.current && lx.current.contains(xx.target) || (xx.preventDefault(), cH.current = [])
        };
      (0, rx.useEffect)((function() {
        return ax && (document.addEventListener("dragover", Zx, !1), document.addEventListener("drop", DH, !1)),
          function() {
            ax && (document.removeEventListener("dragover", Zx), document.removeEventListener("drop", DH))
          }
      }), [lx, ax]), (0, rx.useEffect)((function() {
        return !Kx && Tx && lx.current && lx.current.focus(),
          function() {}
      }), [lx, Tx, Kx]);
      var XH = (0, rx.useCallback)((function(xx) {
          Fx ? Fx(xx) : console.error(xx)
        }), [Fx]),
        NH = (0, rx.useCallback)((function(xx) {
          xx.preventDefault(), xx.persist(), bH(xx), cH.current = [].concat(OH(cH.current), [xx.target]), Bx(xx) && Promise.resolve(hx(xx)).then((function(Hx) {
            if (!wx(xx) || Yx) {
              var Ox = Hx.length,
                rx = Ox > 0 && function(xx) {
                  var Hx = xx.files,
                    Ox = xx.accept,
                    rx = xx.minSize,
                    Kx = xx.maxSize,
                    hx = xx.multiple,
                    cx = xx.maxFiles,
                    Jx = xx.validator;
                  return !(!hx && Hx.length > 1 || hx && cx >= 1 && Hx.length > cx) && Hx.every((function(xx) {
                    var Hx = Mx(qx(xx, Ox), 1)[0],
                      hx = Mx(Lx(xx, rx, Kx), 1)[0],
                      cx = Jx ? Jx(xx) : null;
                    return Hx && hx && !cx
                  }))
                }({
                  files: Hx,
                  accept: Qx,
                  minSize: Jx,
                  maxSize: cx,
                  multiple: tx,
                  maxFiles: Sx,
                  validator: dx
                });
              Rx({
                isDragAccept: rx,
                isDragReject: Ox > 0 && !rx,
                isDragActive: !0,
                type: "setDraggedFiles"
              }), Dx && Dx(xx)
            }
          })).catch((function(xx) {
            return XH(xx)
          }))
        }), [hx, Dx, XH, Yx, Qx, Jx, cx, tx, Sx, dx]),
        AH = (0, rx.useCallback)((function(xx) {
          xx.preventDefault(), xx.persist(), bH(xx);
          var Hx = Bx(xx);
          if (Hx && xx.dataTransfer) try {
            xx.dataTransfer.dropEffect = "copy"
          } catch (Ox) {}
          return Hx && ix && ix(xx), !1
        }), [ix, Yx]),
        fH = (0, rx.useCallback)((function(xx) {
          xx.preventDefault(), xx.persist(), bH(xx);
          var Hx = cH.current.filter((function(xx) {
              return lx.current && lx.current.contains(xx)
            })),
            Ox = Hx.indexOf(xx.target); - 1 !== Ox && Hx.splice(Ox, 1), cH.current = Hx, Hx.length > 0 || (Rx({
            type: "setDraggedFiles",
            isDragActive: !1,
            isDragAccept: !1,
            isDragReject: !1
          }), Bx(xx) && ox && ox(xx))
        }), [lx, ox, Yx]),
        TH = (0, rx.useCallback)((function(xx, Hx) {
          var Ox = [],
            rx = [];
          xx.forEach((function(xx) {
            var Hx = rH(qx(xx, Qx), 2),
              Kx = Hx[0],
              hx = Hx[1],
              tx = rH(Lx(xx, Jx, cx), 2),
              Sx = tx[0],
              Dx = tx[1],
              ox = dx ? dx(xx) : null;
            if (Kx && Sx && !ox) Ox.push(xx);
            else {
              var ix = [hx, Dx];
              ox && (ix = ix.concat(ox)), rx.push({
                file: xx,
                errors: ix.filter((function(xx) {
                  return xx
                }))
              })
            }
          })), (!tx && Ox.length > 1 || tx && Sx >= 1 && Ox.length > Sx) && (Ox.forEach((function(xx) {
            rx.push({
              file: xx,
              errors: [Ux]
            })
          })), Ox.splice(0)), Rx({
            acceptedFiles: Ox,
            fileRejections: rx,
            type: "setFiles"
          }), Xx && Xx(Ox, rx, Hx), rx.length > 0 && jx && jx(rx, Hx), Ox.length > 0 && Ix && Ix(Ox, Hx)
        }), [Rx, tx, Qx, Jx, cx, Sx, Xx, Ix, jx, dx]),
        aH = (0, rx.useCallback)((function(xx) {
          xx.preventDefault(), xx.persist(), bH(xx), cH.current = [], Bx(xx) && Promise.resolve(hx(xx)).then((function(Hx) {
            wx(xx) && !Yx || TH(Hx, xx)
          })).catch((function(xx) {
            return XH(xx)
          })), Rx({
            type: "reset"
          })
        }), [hx, TH, XH, Yx]),
        PH = (0, rx.useCallback)((function() {
          if (KH.current) {
            Rx({
              type: "openDialog"
            }), sx();
            var xx = {
              multiple: tx,
              types: mx
            };
            window.showOpenFilePicker(xx).then((function(xx) {
              return hx(xx)
            })).then((function(xx) {
              TH(xx, null), Rx({
                type: "closeDialog"
              })
            })).catch((function(xx) {
              var Hx;
              (Hx = xx) instanceof DOMException && ("AbortError" === Hx.name || Hx.code === Hx.ABORT_ERR) ? (nx(xx), Rx({
                type: "closeDialog"
              })) : ! function(xx) {
                return xx instanceof DOMException && ("SecurityError" === xx.name || xx.code === xx.SECURITY_ERR)
              }(xx) ? XH(xx) : (KH.current = !1, ex.current ? (ex.current.value = null, ex.current.click()) : XH(new Error("Cannot open the file picker because the https://developer.mozilla.org/en-US/docs/Web/API/File_System_Access_API is not supported and no <input> was provided.")))
            }))
          } else ex.current && (Rx({
            type: "openDialog"
          }), sx(), ex.current.value = null, ex.current.click())
        }), [Rx, sx, nx, fx, TH, XH, mx, tx]),
        zH = (0, rx.useCallback)((function(xx) {
          lx.current && lx.current.isEqualNode(xx.target) && (" " !== xx.key && "Enter" !== xx.key && 32 !== xx.keyCode && 13 !== xx.keyCode || (xx.preventDefault(), PH()))
        }), [lx, PH]),
        WH = (0, rx.useCallback)((function() {
          Rx({
            type: "focus"
          })
        }), []),
        YH = (0, rx.useCallback)((function() {
          Rx({
            type: "blur"
          })
        }), []),
        FH = (0, rx.useCallback)((function() {
          Px || (! function() {
            var xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window.navigator.userAgent;
            return function(xx) {
              return -1 !== xx.indexOf("MSIE") || -1 !== xx.indexOf("Trident/")
            }(xx) || function(xx) {
              return -1 !== xx.indexOf("Edge/")
            }(xx)
          }() ? PH() : setTimeout(PH, 0))
        }), [Px, PH]),
        uH = function(xx) {
          return Kx ? null : xx
        },
        dH = function(xx) {
          return zx ? null : uH(xx)
        },
        GH = function(xx) {
          return Wx ? null : uH(xx)
        },
        bH = function(xx) {
          Yx && xx.stopPropagation()
        },
        MH = (0, rx.useMemo)((function() {
          return function() {
            var xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
              Hx = xx.refKey,
              Ox = void 0 === Hx ? "ref" : Hx,
              rx = xx.role,
              hx = xx.onKeyDown,
              cx = xx.onFocus,
              Jx = xx.onBlur,
              tx = xx.onClick,
              Sx = xx.onDragEnter,
              Dx = xx.onDragOver,
              ox = xx.onDragLeave,
              ix = xx.onDrop,
              Xx = SH(xx, xH);
            return JH(JH(tH({
              onKeyDown: dH(gx(hx, zH)),
              onFocus: dH(gx(cx, WH)),
              onBlur: dH(gx(Jx, YH)),
              onClick: uH(gx(tx, FH)),
              onDragEnter: GH(gx(Sx, NH)),
              onDragOver: GH(gx(Dx, AH)),
              onDragLeave: GH(gx(ox, fH)),
              onDrop: GH(gx(ix, aH)),
              role: "string" === typeof rx && "" !== rx ? rx : "presentation"
            }, Ox, lx), Kx || zx ? {} : {
              tabIndex: 0
            }), Xx)
          }
        }), [lx, zH, WH, YH, FH, NH, AH, fH, aH, zx, Wx, Kx]),
        QH = (0, rx.useCallback)((function(xx) {
          xx.stopPropagation()
        }), []),
        mH = (0, rx.useMemo)((function() {
          return function() {
            var xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
              Hx = xx.refKey,
              Ox = void 0 === Hx ? "ref" : Hx,
              rx = xx.onChange,
              Kx = xx.onClick,
              hx = SH(xx, HH);
            return JH(JH({}, tH({
              accept: Qx,
              multiple: tx,
              type: "file",
              style: {
                display: "none"
              },
              onChange: uH(gx(rx, aH)),
              onClick: uH(gx(Kx, QH)),
              tabIndex: -1
            }, Ox, ex)), hx)
          }
        }), [ex, Ox, tx, aH, Kx]);
      return JH(JH({}, Ex), {}, {
        WU: yx && !Kx,
        getRootProps: MH,
        getInputProps: mH,
        rootRef: lx,
        inputRef: ex,
        open: uH(PH)
      })
    }

    function IH(xx, Hx) {
      switch (Hx.type) {
        case "focus":
          return JH(JH({}, xx), {}, {
            WU: !0
          });
        case "blur":
          return JH(JH({}, xx), {}, {
            WU: !1
          });
        case "openDialog":
          return JH(JH({}, iH), {}, {
            isFileDialogActive: !0
          });
        case "closeDialog":
          return JH(JH({}, xx), {}, {
            isFileDialogActive: !1
          });
        case "setDraggedFiles":
          return JH(JH({}, xx), {}, {
            isDragActive: Hx.isDragActive,
            isDragAccept: Hx.isDragAccept,
            isDragReject: Hx.isDragReject
          });
        case "setFiles":
          return JH(JH({}, xx), {}, {
            acceptedFiles: Hx.acceptedFiles,
            fileRejections: Hx.fileRejections
          });
        case "reset":
          return JH({}, iH);
        default:
          return xx
      }
    }

    function jH() {}
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);