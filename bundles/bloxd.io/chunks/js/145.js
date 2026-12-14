export const id = 145;
export const ids = [145];
export const modules = {
  7617: (pp, op) => {
    op.b = function(pp, op) {
      if (pp && op) {
        var gp = Array.isArray(op) ? op : op.split(","),
          Zp = pp.name || "",
          Tp = (pp.type || "").toLowerCase(),
          zp = Tp.replace(/\/.*$/, "");
        return gp.some((function(pp) {
          var op = pp.trim().toLowerCase();
          return "." === op.charAt(0) ? Zp.toLowerCase().endsWith(op) : op.endsWith("/*") ? zp === op.replace(/\/.*$/, "") : Tp === op
        }))
      }
      return !0
    }
  },
  7593: (pp, op, gp) => {
    gp.d(op, {
      d: () => Co
    });
    var Zp = gp(64),
      Tp = gp(7600),
      zp = gp.n(Tp);

    function Op(pp, op, gp, Zp) {
      return new(gp || (gp = Promise))((function(Tp, zp) {
        function Op(pp) {
          try {
            ap(Zp.next(pp))
          } catch (op) {
            zp(op)
          }
        }

        function Dp(pp) {
          try {
            ap(Zp.throw(pp))
          } catch (op) {
            zp(op)
          }
        }

        function ap(pp) {
          var op;
          pp.done ? Tp(pp.value) : (op = pp.value, op instanceof gp ? op : new gp((function(pp) {
            pp(op)
          }))).then(Op, Dp)
        }
        ap((Zp = Zp.apply(pp, op || [])).next())
      }))
    }

    function Dp(pp, op) {
      var gp, Zp, Tp, zp, Op = {
        label: 0,
        sent: function() {
          if (1 & Tp[0]) throw Tp[1];
          return Tp[1]
        },
        trys: [],
        ops: []
      };
      return zp = {
        next: Dp(0),
        throw: Dp(1),
        return: Dp(2)
      }, "function" === typeof Symbol && (zp[Symbol.iterator] = function() {
        return this
      }), zp;

      function Dp(Dp) {
        return function(ap) {
          return function(Dp) {
            if (gp) throw new TypeError("Generator is already executing.");
            for (; zp && (zp = 0, Dp[0] && (Op = 0)), Op;) try {
              if (gp = 1, Zp && (Tp = 2 & Dp[0] ? Zp.return : Dp[0] ? Zp.throw || ((Tp = Zp.return) && Tp.call(Zp), 0) : Zp.next) && !(Tp = Tp.call(Zp, Dp[1])).done) return Tp;
              switch (Zp = 0, Tp && (Dp = [2 & Dp[0], Tp.value]), Dp[0]) {
                case 0:
                case 1:
                  Tp = Dp;
                  break;
                case 4:
                  return Op.label++, {
                    value: Dp[1],
                    done: !1
                  };
                case 5:
                  Op.label++, Zp = Dp[1], Dp = [0];
                  continue;
                case 7:
                  Dp = Op.ops.pop(), Op.trys.pop();
                  continue;
                default:
                  if (!(Tp = (Tp = Op.trys).length > 0 && Tp[Tp.length - 1]) && (6 === Dp[0] || 2 === Dp[0])) {
                    Op = 0;
                    continue
                  }
                  if (3 === Dp[0] && (!Tp || Dp[1] > Tp[0] && Dp[1] < Tp[3])) {
                    Op.label = Dp[1];
                    break
                  }
                  if (6 === Dp[0] && Op.label < Tp[1]) {
                    Op.label = Tp[1], Tp = Dp;
                    break
                  }
                  if (Tp && Op.label < Tp[2]) {
                    Op.label = Tp[2], Op.ops.push(Dp);
                    break
                  }
                  Tp[2] && Op.ops.pop(), Op.trys.pop();
                  continue
              }
              Dp = op.call(pp, Op)
            } catch (ap) {
              Dp = [6, ap], Zp = 0
            } finally {
              gp = Tp = 0
            }
            if (5 & Dp[0]) throw Dp[1];
            return {
              value: Dp[0] ? Dp[1] : void 0,
              done: !0
            }
          }([Dp, ap])
        }
      }
    }
    Object.create;

    function ap(pp, op) {
      var gp = "function" === typeof Symbol && pp[Symbol.iterator];
      if (!gp) return pp;
      var Zp, Tp, zp = gp.call(pp),
        Op = [];
      try {
        for (;
          (void 0 === op || op-- > 0) && !(Zp = zp.next()).done;) Op.push(Zp.value)
      } catch (Dp) {
        Tp = {
          error: Dp
        }
      } finally {
        try {
          Zp && !Zp.done && (gp = zp.return) && gp.call(zp)
        } finally {
          if (Tp) throw Tp.error
        }
      }
      return Op
    }

    function Bp(pp, op, gp) {
      if (gp || 2 === arguments.length)
        for (var Zp, Tp = 0, zp = op.length; Tp < zp; Tp++) !Zp && Tp in op || (Zp || (Zp = Array.prototype.slice.call(op, 0, Tp)), Zp[Tp] = op[Tp]);
      return pp.concat(Zp || Array.prototype.slice.call(op))
    }
    Object.create;
    "function" === typeof SuppressedError && SuppressedError;
    var Ip = new Map([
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
      ["dD", "application/vnd.ms-outlook"]
    ]);

    function lp(pp, op) {
      var gp = function(pp) {
        var op = pp.name;
        if (op && -1 !== op.lastIndexOf(".") && !pp.type) {
          var gp = op.split(".").pop().toLowerCase(),
            Zp = Ip.get(gp);
          Zp && Object.defineProperty(pp, "type", {
            value: Zp,
            writable: !1,
            configurable: !1,
            enumerable: !0
          })
        }
        return pp
      }(pp);
      if ("string" !== typeof gp.path) {
        var Zp = pp.webkitRelativePath;
        Object.defineProperty(gp, "path", {
          value: "string" === typeof op ? op : "string" === typeof Zp && Zp.length > 0 ? Zp : pp.name,
          writable: !1,
          configurable: !1,
          enumerable: !0
        })
      }
      return gp
    }
    var bp = [".DS_Store", "Thumbs.db"];

    function jp(pp) {
      return "object" === typeof pp && null !== pp
    }

    function qp(pp) {
      return rp(pp.target.files).map((function(pp) {
        return lp(pp)
      }))
    }

    function Cp(pp) {
      return Op(this, void 0, void 0, (function() {
        return Dp(this, (function(op) {
          switch (op.label) {
            case 0:
              return [4, Promise.all(pp.map((function(pp) {
                return pp.getFile()
              })))];
            case 1:
              return [2, op.sent().map((function(pp) {
                return lp(pp)
              }))]
          }
        }))
      }))
    }

    function ip(pp, op) {
      return Op(this, void 0, void 0, (function() {
        var gp;
        return Dp(this, (function(Zp) {
          switch (Zp.label) {
            case 0:
              return pp.items ? (gp = rp(pp.items).filter((function(pp) {
                return "file" === pp.kind
              })), "drop" !== op ? [2, gp] : [4, Promise.all(gp.map(dp))]) : [3, 2];
            case 1:
              return [2, Up(Vp(Zp.sent()))];
            case 2:
              return [2, Up(rp(pp.files).map((function(pp) {
                return lp(pp)
              })))]
          }
        }))
      }))
    }

    function Up(pp) {
      return pp.filter((function(pp) {
        return -1 === bp.indexOf(pp.name)
      }))
    }

    function rp(pp) {
      if (null === pp) return [];
      for (var op = [], gp = 0; gp < pp.length; gp++) {
        var Zp = pp[gp];
        op.push(Zp)
      }
      return op
    }

    function dp(pp) {
      if ("function" !== typeof pp.webkitGetAsEntry) return vp(pp);
      var op = pp.webkitGetAsEntry();
      return op && op.isDirectory ? Rp(op) : vp(pp)
    }

    function Vp(pp) {
      return pp.reduce((function(pp, op) {
        return Bp(Bp([], ap(pp), !1), ap(Array.isArray(op) ? Vp(op) : [op]), !1)
      }), [])
    }

    function vp(pp) {
      var op = pp.getAsFile();
      if (!op) return Promise.reject("".concat(pp, " is not a File"));
      var gp = lp(op);
      return Promise.resolve(gp)
    }

    function Sp(pp) {
      return Op(this, void 0, void 0, (function() {
        return Dp(this, (function(op) {
          return [2, pp.isDirectory ? Rp(pp) : Fp(pp)]
        }))
      }))
    }

    function Rp(pp) {
      var op = pp.createReader();
      return new Promise((function(pp, gp) {
        var Zp = [];
        ! function Tp() {
          var zp = this;
          op.readEntries((function(op) {
            return Op(zp, void 0, void 0, (function() {
              var zp, Op, ap;
              return Dp(this, (function(Dp) {
                switch (Dp.label) {
                  case 0:
                    if (op.length) return [3, 5];
                    Dp.label = 1;
                  case 1:
                    return Dp.trys.push([1, 3, , 4]), [4, Promise.all(Zp)];
                  case 2:
                    return zp = Dp.sent(), pp(zp), [3, 4];
                  case 3:
                    return Op = Dp.sent(), gp(Op), [3, 4];
                  case 4:
                    return [3, 6];
                  case 5:
                    ap = Promise.all(op.map(Sp)), Zp.push(ap), Tp(), Dp.label = 6;
                  case 6:
                    return [2]
                }
              }))
            }))
          }), (function(pp) {
            gp(pp)
          }))
        }()
      }))
    }

    function Fp(pp) {
      return Op(this, void 0, void 0, (function() {
        return Dp(this, (function(op) {
          return [2, new Promise((function(op, gp) {
            pp.file((function(gp) {
              var Zp = lp(gp, pp.fullPath);
              op(Zp)
            }), (function(pp) {
              gp(pp)
            }))
          }))]
        }))
      }))
    }
    var Ap = gp(7617);

    function yp(pp) {
      return function(pp) {
        if (Array.isArray(pp)) return np(pp)
      }(pp) || function(pp) {
        if ("undefined" !== typeof Symbol && null != pp[Symbol.iterator] || null != pp["@@iterator"]) return Array.from(pp)
      }(pp) || Mp(pp) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function sp(pp, op) {
      var gp = Object.keys(pp);
      if (Object.getOwnPropertySymbols) {
        var Zp = Object.getOwnPropertySymbols(pp);
        op && (Zp = Zp.filter((function(op) {
          return Object.getOwnPropertyDescriptor(pp, op).enumerable
        }))), gp.push.apply(gp, Zp)
      }
      return gp
    }

    function Jp(pp) {
      for (var op = 1; op < arguments.length; op++) {
        var gp = null != arguments[op] ? arguments[op] : {};
        op % 2 ? sp(Object(gp), !0).forEach((function(op) {
          Lp(pp, op, gp[op])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(pp, Object.getOwnPropertyDescriptors(gp)) : sp(Object(gp)).forEach((function(op) {
          Object.defineProperty(pp, op, Object.getOwnPropertyDescriptor(gp, op))
        }))
      }
      return pp
    }

    function Lp(pp, op, gp) {
      return op in pp ? Object.defineProperty(pp, op, {
        value: gp,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : pp[op] = gp, pp
    }

    function kp(pp, op) {
      return function(pp) {
        if (Array.isArray(pp)) return pp
      }(pp) || function(pp, op) {
        var gp = null == pp ? null : "undefined" !== typeof Symbol && pp[Symbol.iterator] || pp["@@iterator"];
        if (null == gp) return;
        var Zp, Tp, zp = [],
          Op = !0,
          Dp = !1;
        try {
          for (gp = gp.call(pp); !(Op = (Zp = gp.next()).done) && (zp.push(Zp.value), !op || zp.length !== op); Op = !0);
        } catch (ap) {
          Dp = !0, Tp = ap
        } finally {
          try {
            Op || null == gp.return || gp.return()
          } finally {
            if (Dp) throw Tp
          }
        }
        return zp
      }(pp, op) || Mp(pp, op) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Mp(pp, op) {
      if (pp) {
        if ("string" === typeof pp) return np(pp, op);
        var gp = Object.prototype.toString.call(pp).slice(8, -1);
        return "Object" === gp && pp.constructor && (gp = pp.constructor.name), "Map" === gp || "Set" === gp ? Array.from(pp) : "Arguments" === gp || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(gp) ? np(pp, op) : void 0
      }
    }

    function np(pp, op) {
      (null == op || op > pp.length) && (op = pp.length);
      for (var gp = 0, Zp = new Array(op); gp < op; gp++) Zp[gp] = pp[gp];
      return Zp
    }
    var Xp = "file-invalid-type",
      mp = "file-too-large",
      Wp = "file-too-small",
      cp = "too-many-files",
      Gp = function(pp) {
        pp = Array.isArray(pp) && 1 === pp.length ? pp[0] : pp;
        var op = Array.isArray(pp) ? "one of ".concat(pp.join(", ")) : pp;
        return {
          code: Xp,
          message: "File type must be ".concat(op)
        }
      },
      wp = function(pp) {
        return {
          code: mp,
          message: "File is larger than ".concat(pp, " ").concat(1 === pp ? "byte" : "bytes")
        }
      },
      Pp = function(pp) {
        return {
          code: Wp,
          message: "File is smaller than ".concat(pp, " ").concat(1 === pp ? "byte" : "bytes")
        }
      },
      Hp = {
        code: cp,
        message: "Too many files"
      };

    function Yp(pp, op) {
      var gp = "application/x-moz-file" === pp.type || (0, Ap.b)(pp, op);
      return [gp, gp ? null : Gp(op)]
    }

    function xp(pp, op, gp) {
      if (Qp(pp.size))
        if (Qp(op) && Qp(gp)) {
          if (pp.size > gp) return [!1, wp(gp)];
          if (pp.size < op) return [!1, Pp(op)]
        } else {
          if (Qp(op) && pp.size < op) return [!1, Pp(op)];
          if (Qp(gp) && pp.size > gp) return [!1, wp(gp)]
        } return [!0, null]
    }

    function Qp(pp) {
      return void 0 !== pp && null !== pp
    }

    function Ep(pp) {
      return "function" === typeof pp.isPropagationStopped ? pp.isPropagationStopped() : "undefined" !== typeof pp.cancelBubble && pp.cancelBubble
    }

    function hp(pp) {
      return pp.dataTransfer ? Array.prototype.some.call(pp.dataTransfer.types, (function(pp) {
        return "Files" === pp || "application/x-moz-file" === pp
      })) : !!pp.target && !!pp.target.files
    }

    function tp(pp) {
      pp.preventDefault()
    }

    function ep() {
      for (var pp = arguments.length, op = new Array(pp), gp = 0; gp < pp; gp++) op[gp] = arguments[gp];
      return function(pp) {
        for (var gp = arguments.length, Zp = new Array(gp > 1 ? gp - 1 : 0), Tp = 1; Tp < gp; Tp++) Zp[Tp - 1] = arguments[Tp];
        return op.some((function(op) {
          return !Ep(pp) && op && op.apply(void 0, [pp].concat(Zp)), Ep(pp)
        }))
      }
    }

    function fp(pp) {
      return "audio/*" === pp || "video/*" === pp || "image/*" === pp || "text/*" === pp || /\w+\/[-+.\w]+/g.test(pp)
    }

    function Kp(pp) {
      return /^.*\.[\w]+$/.test(pp)
    }
    var Np = ["children"],
      po = ["open"],
      oo = ["refKey", "role", "onKeyDown", "onFocus", "onBlur", "onClick", "onDragEnter", "onDragOver", "onDragLeave", "onDrop"],
      go = ["refKey", "onChange", "onClick"];

    function Zo(pp) {
      return function(pp) {
        if (Array.isArray(pp)) return Oo(pp)
      }(pp) || function(pp) {
        if ("undefined" !== typeof Symbol && null != pp[Symbol.iterator] || null != pp["@@iterator"]) return Array.from(pp)
      }(pp) || zo(pp) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function To(pp, op) {
      return function(pp) {
        if (Array.isArray(pp)) return pp
      }(pp) || function(pp, op) {
        var gp = null == pp ? null : "undefined" !== typeof Symbol && pp[Symbol.iterator] || pp["@@iterator"];
        if (null == gp) return;
        var Zp, Tp, zp = [],
          Op = !0,
          Dp = !1;
        try {
          for (gp = gp.call(pp); !(Op = (Zp = gp.next()).done) && (zp.push(Zp.value), !op || zp.length !== op); Op = !0);
        } catch (ap) {
          Dp = !0, Tp = ap
        } finally {
          try {
            Op || null == gp.return || gp.return()
          } finally {
            if (Dp) throw Tp
          }
        }
        return zp
      }(pp, op) || zo(pp, op) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function zo(pp, op) {
      if (pp) {
        if ("string" === typeof pp) return Oo(pp, op);
        var gp = Object.prototype.toString.call(pp).slice(8, -1);
        return "Object" === gp && pp.constructor && (gp = pp.constructor.name), "Map" === gp || "Set" === gp ? Array.from(pp) : "Arguments" === gp || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(gp) ? Oo(pp, op) : void 0
      }
    }

    function Oo(pp, op) {
      (null == op || op > pp.length) && (op = pp.length);
      for (var gp = 0, Zp = new Array(op); gp < op; gp++) Zp[gp] = pp[gp];
      return Zp
    }

    function Do(pp, op) {
      var gp = Object.keys(pp);
      if (Object.getOwnPropertySymbols) {
        var Zp = Object.getOwnPropertySymbols(pp);
        op && (Zp = Zp.filter((function(op) {
          return Object.getOwnPropertyDescriptor(pp, op).enumerable
        }))), gp.push.apply(gp, Zp)
      }
      return gp
    }

    function ao(pp) {
      for (var op = 1; op < arguments.length; op++) {
        var gp = null != arguments[op] ? arguments[op] : {};
        op % 2 ? Do(Object(gp), !0).forEach((function(op) {
          Bo(pp, op, gp[op])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(pp, Object.getOwnPropertyDescriptors(gp)) : Do(Object(gp)).forEach((function(op) {
          Object.defineProperty(pp, op, Object.getOwnPropertyDescriptor(gp, op))
        }))
      }
      return pp
    }

    function Bo(pp, op, gp) {
      return op in pp ? Object.defineProperty(pp, op, {
        value: gp,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : pp[op] = gp, pp
    }

    function Io(pp, op) {
      if (null == pp) return {};
      var gp, Zp, Tp = function(pp, op) {
        if (null == pp) return {};
        var gp, Zp, Tp = {},
          zp = Object.keys(pp);
        for (Zp = 0; Zp < zp.length; Zp++) gp = zp[Zp], op.indexOf(gp) >= 0 || (Tp[gp] = pp[gp]);
        return Tp
      }(pp, op);
      if (Object.getOwnPropertySymbols) {
        var zp = Object.getOwnPropertySymbols(pp);
        for (Zp = 0; Zp < zp.length; Zp++) gp = zp[Zp], op.indexOf(gp) >= 0 || Object.prototype.propertyIsEnumerable.call(pp, gp) && (Tp[gp] = pp[gp])
      }
      return Tp
    }
    var bo = (0, Zp.forwardRef)((function(pp, op) {
      var gp = pp.children,
        Tp = Co(Io(pp, Np)),
        zp = Tp.open,
        Op = Io(Tp, po);
      return (0, Zp.useImperativeHandle)(op, (function() {
        return {
          open: zp
        }
      }), [zp]), Zp.createElement(Zp.Fragment, null, gp(ao(ao({}, Op), {}, {
        open: zp
      })))
    }));
    bo.displayName = "Dropzone";
    var jo = {
      disabled: !1,
      getFilesFromEvent: function(pp) {
        return Op(this, void 0, void 0, (function() {
          return Dp(this, (function(op) {
            return jp(pp) && jp(pp.dataTransfer) ? [2, ip(pp.dataTransfer, pp.type)] : function(pp) {
              return jp(pp) && jp(pp.target)
            }(pp) ? [2, qp(pp)] : Array.isArray(pp) && pp.every((function(pp) {
              return "getFile" in pp && "function" === typeof pp.getFile
            })) ? [2, Cp(pp)] : [2, []]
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
    bo.defaultProps = jo, bo.propTypes = {
      children: zp().func,
      accept: zp().objectOf(zp().arrayOf(zp().string)),
      multiple: zp().bool,
      preventDropOnDocument: zp().bool,
      noClick: zp().bool,
      noKeyboard: zp().bool,
      noDrag: zp().bool,
      noDragEventsBubbling: zp().bool,
      minSize: zp().number,
      maxSize: zp().number,
      maxFiles: zp().number,
      disabled: zp().bool,
      getFilesFromEvent: zp().func,
      onFileDialogCancel: zp().func,
      onFileDialogOpen: zp().func,
      useFsAccessApi: zp().bool,
      autoFocus: zp().bool,
      onDragEnter: zp().func,
      onDragLeave: zp().func,
      onDragOver: zp().func,
      onDrop: zp().func,
      onDropAccepted: zp().func,
      onDropRejected: zp().func,
      onError: zp().func,
      validator: zp().func
    };
    var qo = {
      Py: !1,
      isFileDialogActive: !1,
      isDragActive: !1,
      isDragAccept: !1,
      isDragReject: !1,
      acceptedFiles: [],
      fileRejections: []
    };

    function Co() {
      var pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        op = ao(ao({}, jo), pp),
        gp = op.accept,
        Tp = op.disabled,
        zp = op.getFilesFromEvent,
        Op = op.maxSize,
        Dp = op.minSize,
        ap = op.multiple,
        Bp = op.maxFiles,
        Ip = op.onDragEnter,
        lp = op.onDragLeave,
        bp = op.onDragOver,
        jp = op.onDrop,
        qp = op.onDropAccepted,
        Cp = op.onDropRejected,
        ip = op.onFileDialogCancel,
        Up = op.onFileDialogOpen,
        rp = op.useFsAccessApi,
        dp = op.autoFocus,
        Vp = op.preventDropOnDocument,
        vp = op.noClick,
        Sp = op.noKeyboard,
        Rp = op.noDrag,
        Fp = op.noDragEventsBubbling,
        Ap = op.onError,
        sp = op.validator,
        Mp = (0, Zp.useMemo)((function() {
          return function(pp) {
            if (Qp(pp)) return Object.entries(pp).reduce((function(pp, op) {
              var gp = kp(op, 2),
                Zp = gp[0],
                Tp = gp[1];
              return [].concat(yp(pp), [Zp], yp(Tp))
            }), []).filter((function(pp) {
              return fp(pp) || Kp(pp)
            })).join(",")
          }(gp)
        }), [gp]),
        np = (0, Zp.useMemo)((function() {
          return function(pp) {
            return Qp(pp) ? [{
              description: "Files",
              accept: Object.entries(pp).filter((function(pp) {
                var op = kp(pp, 2),
                  gp = op[0],
                  Zp = op[1],
                  Tp = !0;
                return fp(gp) || (console.warn('Skipped "'.concat(gp, '" because it is not a valid MIME type. Check https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types/Common_types for a list of valid MIME types.')), Tp = !1), Array.isArray(Zp) && Zp.every(Kp) || (console.warn('Skipped "'.concat(gp, '" because an invalid file extension was provided.')), Tp = !1), Tp
              })).reduce((function(pp, op) {
                var gp = kp(op, 2),
                  Zp = gp[0],
                  Tp = gp[1];
                return Jp(Jp({}, pp), {}, Lp({}, Zp, Tp))
              }), {})
            }] : pp
          }(gp)
        }), [gp]),
        Xp = (0, Zp.useMemo)((function() {
          return "function" === typeof Up ? Up : Uo
        }), [Up]),
        mp = (0, Zp.useMemo)((function() {
          return "function" === typeof ip ? ip : Uo
        }), [ip]),
        Wp = (0, Zp.useRef)(null),
        cp = (0, Zp.useRef)(null),
        Gp = To((0, Zp.useReducer)(io, qo), 2),
        wp = Gp[0],
        Pp = Gp[1],
        Np = wp.Py,
        po = wp.isFileDialogActive,
        zo = (0, Zp.useRef)("undefined" !== typeof window && window.isSecureContext && rp && "showOpenFilePicker" in window),
        Oo = function() {
          !zo.current && po && setTimeout((function() {
            cp.current && (cp.current.files.length || (Pp({
              type: "closeDialog"
            }), mp()))
          }), 300)
        };
      (0, Zp.useEffect)((function() {
        return window.addEventListener("focus", Oo, !1),
          function() {
            window.removeEventListener("focus", Oo, !1)
          }
      }), [cp, po, mp, zo]);
      var Do = (0, Zp.useRef)([]),
        bo = function(pp) {
          Wp.current && Wp.current.contains(pp.target) || (pp.preventDefault(), Do.current = [])
        };
      (0, Zp.useEffect)((function() {
        return Vp && (document.addEventListener("dragover", tp, !1), document.addEventListener("drop", bo, !1)),
          function() {
            Vp && (document.removeEventListener("dragover", tp), document.removeEventListener("drop", bo))
          }
      }), [Wp, Vp]), (0, Zp.useEffect)((function() {
        return !Tp && dp && Wp.current && Wp.current.focus(),
          function() {}
      }), [Wp, dp, Tp]);
      var Co = (0, Zp.useCallback)((function(pp) {
          Ap ? Ap(pp) : console.error(pp)
        }), [Ap]),
        ro = (0, Zp.useCallback)((function(pp) {
          pp.preventDefault(), pp.persist(), no(pp), Do.current = [].concat(Zo(Do.current), [pp.target]), hp(pp) && Promise.resolve(zp(pp)).then((function(op) {
            if (!Ep(pp) || Fp) {
              var gp = op.length,
                Zp = gp > 0 && function(pp) {
                  var op = pp.files,
                    gp = pp.accept,
                    Zp = pp.minSize,
                    Tp = pp.maxSize,
                    zp = pp.multiple,
                    Op = pp.maxFiles,
                    Dp = pp.validator;
                  return !(!zp && op.length > 1 || zp && Op >= 1 && op.length > Op) && op.every((function(pp) {
                    var op = kp(Yp(pp, gp), 1)[0],
                      zp = kp(xp(pp, Zp, Tp), 1)[0],
                      Op = Dp ? Dp(pp) : null;
                    return op && zp && !Op
                  }))
                }({
                  files: op,
                  accept: Mp,
                  minSize: Dp,
                  maxSize: Op,
                  multiple: ap,
                  maxFiles: Bp,
                  validator: sp
                });
              Pp({
                isDragAccept: Zp,
                isDragReject: gp > 0 && !Zp,
                isDragActive: !0,
                type: "setDraggedFiles"
              }), Ip && Ip(pp)
            }
          })).catch((function(pp) {
            return Co(pp)
          }))
        }), [zp, Ip, Co, Fp, Mp, Dp, Op, ap, Bp, sp]),
        Vo = (0, Zp.useCallback)((function(pp) {
          pp.preventDefault(), pp.persist(), no(pp);
          var op = hp(pp);
          if (op && pp.dataTransfer) try {
            pp.dataTransfer.dropEffect = "copy"
          } catch (gp) {}
          return op && bp && bp(pp), !1
        }), [bp, Fp]),
        vo = (0, Zp.useCallback)((function(pp) {
          pp.preventDefault(), pp.persist(), no(pp);
          var op = Do.current.filter((function(pp) {
              return Wp.current && Wp.current.contains(pp)
            })),
            gp = op.indexOf(pp.target); - 1 !== gp && op.splice(gp, 1), Do.current = op, op.length > 0 || (Pp({
            type: "setDraggedFiles",
            isDragActive: !1,
            isDragAccept: !1,
            isDragReject: !1
          }), hp(pp) && lp && lp(pp))
        }), [Wp, lp, Fp]),
        So = (0, Zp.useCallback)((function(pp, op) {
          var gp = [],
            Zp = [];
          pp.forEach((function(pp) {
            var op = To(Yp(pp, Mp), 2),
              Tp = op[0],
              zp = op[1],
              ap = To(xp(pp, Dp, Op), 2),
              Bp = ap[0],
              Ip = ap[1],
              lp = sp ? sp(pp) : null;
            if (Tp && Bp && !lp) gp.push(pp);
            else {
              var bp = [zp, Ip];
              lp && (bp = bp.concat(lp)), Zp.push({
                file: pp,
                errors: bp.filter((function(pp) {
                  return pp
                }))
              })
            }
          })), (!ap && gp.length > 1 || ap && Bp >= 1 && gp.length > Bp) && (gp.forEach((function(pp) {
            Zp.push({
              file: pp,
              errors: [Hp]
            })
          })), gp.splice(0)), Pp({
            acceptedFiles: gp,
            fileRejections: Zp,
            type: "setFiles"
          }), jp && jp(gp, Zp, op), Zp.length > 0 && Cp && Cp(Zp, op), gp.length > 0 && qp && qp(gp, op)
        }), [Pp, ap, Mp, Dp, Op, Bp, jp, qp, Cp, sp]),
        Ro = (0, Zp.useCallback)((function(pp) {
          pp.preventDefault(), pp.persist(), no(pp), Do.current = [], hp(pp) && Promise.resolve(zp(pp)).then((function(op) {
            Ep(pp) && !Fp || So(op, pp)
          })).catch((function(pp) {
            return Co(pp)
          })), Pp({
            type: "reset"
          })
        }), [zp, So, Co, Fp]),
        Fo = (0, Zp.useCallback)((function() {
          if (zo.current) {
            Pp({
              type: "openDialog"
            }), Xp();
            var pp = {
              multiple: ap,
              types: np
            };
            window.showOpenFilePicker(pp).then((function(pp) {
              return zp(pp)
            })).then((function(pp) {
              So(pp, null), Pp({
                type: "closeDialog"
              })
            })).catch((function(pp) {
              var op;
              (op = pp) instanceof DOMException && ("AbortError" === op.name || op.code === op.ABORT_ERR) ? (mp(pp), Pp({
                type: "closeDialog"
              })) : ! function(pp) {
                return pp instanceof DOMException && ("SecurityError" === pp.name || pp.code === pp.SECURITY_ERR)
              }(pp) ? Co(pp) : (zo.current = !1, cp.current ? (cp.current.value = null, cp.current.click()) : Co(new Error("Cannot open the file picker because the https://developer.mozilla.org/en-US/docs/Web/API/File_System_Access_API is not supported and no <input> was provided.")))
            }))
          } else cp.current && (Pp({
            type: "openDialog"
          }), Xp(), cp.current.value = null, cp.current.click())
        }), [Pp, Xp, mp, rp, So, Co, np, ap]),
        Ao = (0, Zp.useCallback)((function(pp) {
          Wp.current && Wp.current.isEqualNode(pp.target) && (" " !== pp.key && "Enter" !== pp.key && 32 !== pp.keyCode && 13 !== pp.keyCode || (pp.preventDefault(), Fo()))
        }), [Wp, Fo]),
        yo = (0, Zp.useCallback)((function() {
          Pp({
            type: "focus"
          })
        }), []),
        so = (0, Zp.useCallback)((function() {
          Pp({
            type: "blur"
          })
        }), []),
        Jo = (0, Zp.useCallback)((function() {
          vp || (! function() {
            var pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window.navigator.userAgent;
            return function(pp) {
              return -1 !== pp.indexOf("MSIE") || -1 !== pp.indexOf("Trident/")
            }(pp) || function(pp) {
              return -1 !== pp.indexOf("Edge/")
            }(pp)
          }() ? Fo() : setTimeout(Fo, 0))
        }), [vp, Fo]),
        Lo = function(pp) {
          return Tp ? null : pp
        },
        ko = function(pp) {
          return Sp ? null : Lo(pp)
        },
        Mo = function(pp) {
          return Rp ? null : Lo(pp)
        },
        no = function(pp) {
          Fp && pp.stopPropagation()
        },
        Xo = (0, Zp.useMemo)((function() {
          return function() {
            var pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
              op = pp.refKey,
              gp = void 0 === op ? "ref" : op,
              Zp = pp.role,
              zp = pp.onKeyDown,
              Op = pp.onFocus,
              Dp = pp.onBlur,
              ap = pp.onClick,
              Bp = pp.onDragEnter,
              Ip = pp.onDragOver,
              lp = pp.onDragLeave,
              bp = pp.onDrop,
              jp = Io(pp, oo);
            return ao(ao(Bo({
              onKeyDown: ko(ep(zp, Ao)),
              onFocus: ko(ep(Op, yo)),
              onBlur: ko(ep(Dp, so)),
              onClick: Lo(ep(ap, Jo)),
              onDragEnter: Mo(ep(Bp, ro)),
              onDragOver: Mo(ep(Ip, Vo)),
              onDragLeave: Mo(ep(lp, vo)),
              onDrop: Mo(ep(bp, Ro)),
              role: "string" === typeof Zp && "" !== Zp ? Zp : "presentation"
            }, gp, Wp), Tp || Sp ? {} : {
              tabIndex: 0
            }), jp)
          }
        }), [Wp, Ao, yo, so, Jo, ro, Vo, vo, Ro, Sp, Rp, Tp]),
        mo = (0, Zp.useCallback)((function(pp) {
          pp.stopPropagation()
        }), []),
        Wo = (0, Zp.useMemo)((function() {
          return function() {
            var pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
              op = pp.refKey,
              gp = void 0 === op ? "ref" : op,
              Zp = pp.onChange,
              Tp = pp.onClick,
              zp = Io(pp, go);
            return ao(ao({}, Bo({
              accept: Mp,
              multiple: ap,
              type: "file",
              style: {
                display: "none"
              },
              onChange: Lo(ep(Zp, Ro)),
              onClick: Lo(ep(Tp, mo)),
              tabIndex: -1
            }, gp, cp)), zp)
          }
        }), [cp, gp, ap, Ro, Tp]);
      return ao(ao({}, wp), {}, {
        Py: Np && !Tp,
        getRootProps: Xo,
        getInputProps: Wo,
        rootRef: Wp,
        inputRef: cp,
        open: Lo(Fo)
      })
    }

    function io(pp, op) {
      switch (op.type) {
        case "focus":
          return ao(ao({}, pp), {}, {
            Py: !0
          });
        case "blur":
          return ao(ao({}, pp), {}, {
            Py: !1
          });
        case "openDialog":
          return ao(ao({}, qo), {}, {
            isFileDialogActive: !0
          });
        case "closeDialog":
          return ao(ao({}, pp), {}, {
            isFileDialogActive: !1
          });
        case "setDraggedFiles":
          return ao(ao({}, pp), {}, {
            isDragActive: op.isDragActive,
            isDragAccept: op.isDragAccept,
            isDragReject: op.isDragReject
          });
        case "setFiles":
          return ao(ao({}, pp), {}, {
            acceptedFiles: op.acceptedFiles,
            fileRejections: op.fileRejections
          });
        case "reset":
          return ao({}, qo);
        default:
          return pp
      }
    }

    function Uo() {}
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);