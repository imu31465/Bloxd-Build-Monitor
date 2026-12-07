export const id = 134;
export const ids = [134];
export const modules = {
  7011: (bb, Lb) => {
    Lb.e = function(bb, Lb) {
      if (bb && Lb) {
        var Qb = Array.isArray(Lb) ? Lb : Lb.split(","),
          Yb = bb.name || "",
          Vb = (bb.type || "").toLowerCase(),
          Hb = Vb.replace(/\/.*$/, "");
        return Qb.some((function(bb) {
          var Lb = bb.trim().toLowerCase();
          return "." === Lb.charAt(0) ? Yb.toLowerCase().endsWith(Lb) : Lb.endsWith("/*") ? Hb === Lb.replace(/\/.*$/, "") : Vb === Lb
        }))
      }
      return !0
    }
  },
  6988: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => XL
    });
    var Yb = Qb(73),
      Vb = Qb(6997),
      Hb = Qb.n(Vb);

    function Sb(bb, Lb, Qb, Yb) {
      return new(Qb || (Qb = Promise))((function(Vb, Hb) {
        function Sb(bb) {
          try {
            fb(Yb.next(bb))
          } catch (Lb) {
            Hb(Lb)
          }
        }

        function rb(bb) {
          try {
            fb(Yb.throw(bb))
          } catch (Lb) {
            Hb(Lb)
          }
        }

        function fb(bb) {
          var Lb;
          bb.done ? Vb(bb.value) : (Lb = bb.value, Lb instanceof Qb ? Lb : new Qb((function(bb) {
            bb(Lb)
          }))).then(Sb, rb)
        }
        fb((Yb = Yb.apply(bb, Lb || [])).next())
      }))
    }

    function rb(bb, Lb) {
      var Qb, Yb, Vb, Hb, Sb = {
        label: 0,
        sent: function() {
          if (1 & Vb[0]) throw Vb[1];
          return Vb[1]
        },
        trys: [],
        ops: []
      };
      return Hb = {
        next: rb(0),
        throw: rb(1),
        return: rb(2)
      }, "function" === typeof Symbol && (Hb[Symbol.iterator] = function() {
        return this
      }), Hb;

      function rb(rb) {
        return function(fb) {
          return function(rb) {
            if (Qb) throw new TypeError("Generator is already executing.");
            for (; Hb && (Hb = 0, rb[0] && (Sb = 0)), Sb;) try {
              if (Qb = 1, Yb && (Vb = 2 & rb[0] ? Yb.return : rb[0] ? Yb.throw || ((Vb = Yb.return) && Vb.call(Yb), 0) : Yb.next) && !(Vb = Vb.call(Yb, rb[1])).done) return Vb;
              switch (Yb = 0, Vb && (rb = [2 & rb[0], Vb.value]), rb[0]) {
                case 0:
                case 1:
                  Vb = rb;
                  break;
                case 4:
                  return Sb.label++, {
                    value: rb[1],
                    done: !1
                  };
                case 5:
                  Sb.label++, Yb = rb[1], rb = [0];
                  continue;
                case 7:
                  rb = Sb.ops.pop(), Sb.trys.pop();
                  continue;
                default:
                  if (!(Vb = (Vb = Sb.trys).length > 0 && Vb[Vb.length - 1]) && (6 === rb[0] || 2 === rb[0])) {
                    Sb = 0;
                    continue
                  }
                  if (3 === rb[0] && (!Vb || rb[1] > Vb[0] && rb[1] < Vb[3])) {
                    Sb.label = rb[1];
                    break
                  }
                  if (6 === rb[0] && Sb.label < Vb[1]) {
                    Sb.label = Vb[1], Vb = rb;
                    break
                  }
                  if (Vb && Sb.label < Vb[2]) {
                    Sb.label = Vb[2], Sb.ops.push(rb);
                    break
                  }
                  Vb[2] && Sb.ops.pop(), Sb.trys.pop();
                  continue
              }
              rb = Lb.call(bb, Sb)
            } catch (fb) {
              rb = [6, fb], Yb = 0
            } finally {
              Qb = Vb = 0
            }
            if (5 & rb[0]) throw rb[1];
            return {
              value: rb[0] ? rb[1] : void 0,
              done: !0
            }
          }([rb, fb])
        }
      }
    }
    Object.create;

    function fb(bb, Lb) {
      var Qb = "function" === typeof Symbol && bb[Symbol.iterator];
      if (!Qb) return bb;
      var Yb, Vb, Hb = Qb.call(bb),
        Sb = [];
      try {
        for (;
          (void 0 === Lb || Lb-- > 0) && !(Yb = Hb.next()).done;) Sb.push(Yb.value)
      } catch (rb) {
        Vb = {
          error: rb
        }
      } finally {
        try {
          Yb && !Yb.done && (Qb = Hb.return) && Qb.call(Hb)
        } finally {
          if (Vb) throw Vb.error
        }
      }
      return Sb
    }

    function mb(bb, Lb, Qb) {
      if (Qb || 2 === arguments.length)
        for (var Yb, Vb = 0, Hb = Lb.length; Vb < Hb; Vb++) !Yb && Vb in Lb || (Yb || (Yb = Array.prototype.slice.call(Lb, 0, Vb)), Yb[Vb] = Lb[Vb]);
      return bb.concat(Yb || Array.prototype.slice.call(Lb))
    }
    Object.create;
    "function" === typeof SuppressedError && SuppressedError;
    var Ab = new Map([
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
      ["Nm", "application/vnd.ms-outlook"]
    ]);

    function Fb(bb, Lb) {
      var Qb = function(bb) {
        var Lb = bb.name;
        if (Lb && -1 !== Lb.lastIndexOf(".") && !bb.type) {
          var Qb = Lb.split(".").pop().toLowerCase(),
            Yb = Ab.get(Qb);
          Yb && Object.defineProperty(bb, "type", {
            value: Yb,
            writable: !1,
            configurable: !1,
            enumerable: !0
          })
        }
        return bb
      }(bb);
      if ("string" !== typeof Qb.path) {
        var Yb = bb.webkitRelativePath;
        Object.defineProperty(Qb, "path", {
          value: "string" === typeof Lb ? Lb : "string" === typeof Yb && Yb.length > 0 ? Yb : bb.name,
          writable: !1,
          configurable: !1,
          enumerable: !0
        })
      }
      return Qb
    }
    var wb = [".DS_Store", "Thumbs.db"];

    function Xb(bb) {
      return "object" === typeof bb && null !== bb
    }

    function Gb(bb) {
      return ab(bb.target.files).map((function(bb) {
        return Fb(bb)
      }))
    }

    function Tb(bb) {
      return Sb(this, void 0, void 0, (function() {
        return rb(this, (function(Lb) {
          switch (Lb.label) {
            case 0:
              return [4, Promise.all(bb.map((function(bb) {
                return bb.getFile()
              })))];
            case 1:
              return [2, Lb.sent().map((function(bb) {
                return Fb(bb)
              }))]
          }
        }))
      }))
    }

    function kb(bb, Lb) {
      return Sb(this, void 0, void 0, (function() {
        var Qb;
        return rb(this, (function(Yb) {
          switch (Yb.label) {
            case 0:
              return bb.items ? (Qb = ab(bb.items).filter((function(bb) {
                return "file" === bb.kind
              })), "drop" !== Lb ? [2, Qb] : [4, Promise.all(Qb.map(lb))]) : [3, 2];
            case 1:
              return [2, ib(Nb(Yb.sent()))];
            case 2:
              return [2, ib(ab(bb.files).map((function(bb) {
                return Fb(bb)
              })))]
          }
        }))
      }))
    }

    function ib(bb) {
      return bb.filter((function(bb) {
        return -1 === wb.indexOf(bb.name)
      }))
    }

    function ab(bb) {
      if (null === bb) return [];
      for (var Lb = [], Qb = 0; Qb < bb.length; Qb++) {
        var Yb = bb[Qb];
        Lb.push(Yb)
      }
      return Lb
    }

    function lb(bb) {
      if ("function" !== typeof bb.webkitGetAsEntry) return sb(bb);
      var Lb = bb.webkitGetAsEntry();
      return Lb && Lb.isDirectory ? zb(Lb) : sb(bb)
    }

    function Nb(bb) {
      return bb.reduce((function(bb, Lb) {
        return mb(mb([], fb(bb), !1), fb(Array.isArray(Lb) ? Nb(Lb) : [Lb]), !1)
      }), [])
    }

    function sb(bb) {
      var Lb = bb.getAsFile();
      if (!Lb) return Promise.reject("".concat(bb, " is not a File"));
      var Qb = Fb(Lb);
      return Promise.resolve(Qb)
    }

    function xb(bb) {
      return Sb(this, void 0, void 0, (function() {
        return rb(this, (function(Lb) {
          return [2, bb.isDirectory ? zb(bb) : Pb(bb)]
        }))
      }))
    }

    function zb(bb) {
      var Lb = bb.createReader();
      return new Promise((function(bb, Qb) {
        var Yb = [];
        ! function Vb() {
          var Hb = this;
          Lb.readEntries((function(Lb) {
            return Sb(Hb, void 0, void 0, (function() {
              var Hb, Sb, fb;
              return rb(this, (function(rb) {
                switch (rb.label) {
                  case 0:
                    if (Lb.length) return [3, 5];
                    rb.label = 1;
                  case 1:
                    return rb.trys.push([1, 3, , 4]), [4, Promise.all(Yb)];
                  case 2:
                    return Hb = rb.sent(), bb(Hb), [3, 4];
                  case 3:
                    return Sb = rb.sent(), Qb(Sb), [3, 4];
                  case 4:
                    return [3, 6];
                  case 5:
                    fb = Promise.all(Lb.map(xb)), Yb.push(fb), Vb(), rb.label = 6;
                  case 6:
                    return [2]
                }
              }))
            }))
          }), (function(bb) {
            Qb(bb)
          }))
        }()
      }))
    }

    function Pb(bb) {
      return Sb(this, void 0, void 0, (function() {
        return rb(this, (function(Lb) {
          return [2, new Promise((function(Lb, Qb) {
            bb.file((function(Qb) {
              var Yb = Fb(Qb, bb.fullPath);
              Lb(Yb)
            }), (function(bb) {
              Qb(bb)
            }))
          }))]
        }))
      }))
    }
    var gb = Qb(7011);

    function Jb(bb) {
      return function(bb) {
        if (Array.isArray(bb)) return jb(bb)
      }(bb) || function(bb) {
        if ("undefined" !== typeof Symbol && null != bb[Symbol.iterator] || null != bb["@@iterator"]) return Array.from(bb)
      }(bb) || ob(bb) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function eb(bb, Lb) {
      var Qb = Object.keys(bb);
      if (Object.getOwnPropertySymbols) {
        var Yb = Object.getOwnPropertySymbols(bb);
        Lb && (Yb = Yb.filter((function(Lb) {
          return Object.getOwnPropertyDescriptor(bb, Lb).enumerable
        }))), Qb.push.apply(Qb, Yb)
      }
      return Qb
    }

    function Kb(bb) {
      for (var Lb = 1; Lb < arguments.length; Lb++) {
        var Qb = null != arguments[Lb] ? arguments[Lb] : {};
        Lb % 2 ? eb(Object(Qb), !0).forEach((function(Lb) {
          pb(bb, Lb, Qb[Lb])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(bb, Object.getOwnPropertyDescriptors(Qb)) : eb(Object(Qb)).forEach((function(Lb) {
          Object.defineProperty(bb, Lb, Object.getOwnPropertyDescriptor(Qb, Lb))
        }))
      }
      return bb
    }

    function pb(bb, Lb, Qb) {
      return Lb in bb ? Object.defineProperty(bb, Lb, {
        value: Qb,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : bb[Lb] = Qb, bb
    }

    function Mb(bb, Lb) {
      return function(bb) {
        if (Array.isArray(bb)) return bb
      }(bb) || function(bb, Lb) {
        var Qb = null == bb ? null : "undefined" !== typeof Symbol && bb[Symbol.iterator] || bb["@@iterator"];
        if (null == Qb) return;
        var Yb, Vb, Hb = [],
          Sb = !0,
          rb = !1;
        try {
          for (Qb = Qb.call(bb); !(Sb = (Yb = Qb.next()).done) && (Hb.push(Yb.value), !Lb || Hb.length !== Lb); Sb = !0);
        } catch (fb) {
          rb = !0, Vb = fb
        } finally {
          try {
            Sb || null == Qb.return || Qb.return()
          } finally {
            if (rb) throw Vb
          }
        }
        return Hb
      }(bb, Lb) || ob(bb, Lb) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function ob(bb, Lb) {
      if (bb) {
        if ("string" === typeof bb) return jb(bb, Lb);
        var Qb = Object.prototype.toString.call(bb).slice(8, -1);
        return "Object" === Qb && bb.constructor && (Qb = bb.constructor.name), "Map" === Qb || "Set" === Qb ? Array.from(bb) : "Arguments" === Qb || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Qb) ? jb(bb, Lb) : void 0
      }
    }

    function jb(bb, Lb) {
      (null == Lb || Lb > bb.length) && (Lb = bb.length);
      for (var Qb = 0, Yb = new Array(Lb); Qb < Lb; Qb++) Yb[Qb] = bb[Qb];
      return Yb
    }
    var Ib = "file-invalid-type",
      Eb = "file-too-large",
      Ob = "file-too-small",
      Bb = "too-many-files",
      hb = function(bb) {
        bb = Array.isArray(bb) && 1 === bb.length ? bb[0] : bb;
        var Lb = Array.isArray(bb) ? "one of ".concat(bb.join(", ")) : bb;
        return {
          code: Ib,
          message: "File type must be ".concat(Lb)
        }
      },
      tb = function(bb) {
        return {
          code: Eb,
          message: "File is larger than ".concat(bb, " ").concat(1 === bb ? "byte" : "bytes")
        }
      },
      Cb = function(bb) {
        return {
          code: Ob,
          message: "File is smaller than ".concat(bb, " ").concat(1 === bb ? "byte" : "bytes")
        }
      },
      qb = {
        code: Bb,
        message: "Too many files"
      };

    function ub(bb, Lb) {
      var Qb = "application/x-moz-file" === bb.type || (0, gb.e)(bb, Lb);
      return [Qb, Qb ? null : hb(Lb)]
    }

    function cb(bb, Lb, Qb) {
      if (yb(bb.size))
        if (yb(Lb) && yb(Qb)) {
          if (bb.size > Qb) return [!1, tb(Qb)];
          if (bb.size < Lb) return [!1, Cb(Lb)]
        } else {
          if (yb(Lb) && bb.size < Lb) return [!1, Cb(Lb)];
          if (yb(Qb) && bb.size > Qb) return [!1, tb(Qb)]
        } return [!0, null]
    }

    function yb(bb) {
      return void 0 !== bb && null !== bb
    }

    function Wb(bb) {
      return "function" === typeof bb.isPropagationStopped ? bb.isPropagationStopped() : "undefined" !== typeof bb.cancelBubble && bb.cancelBubble
    }

    function Db(bb) {
      return bb.dataTransfer ? Array.prototype.some.call(bb.dataTransfer.types, (function(bb) {
        return "Files" === bb || "application/x-moz-file" === bb
      })) : !!bb.target && !!bb.target.files
    }

    function Ub(bb) {
      bb.preventDefault()
    }

    function Zb() {
      for (var bb = arguments.length, Lb = new Array(bb), Qb = 0; Qb < bb; Qb++) Lb[Qb] = arguments[Qb];
      return function(bb) {
        for (var Qb = arguments.length, Yb = new Array(Qb > 1 ? Qb - 1 : 0), Vb = 1; Vb < Qb; Vb++) Yb[Vb - 1] = arguments[Vb];
        return Lb.some((function(Lb) {
          return !Wb(bb) && Lb && Lb.apply(void 0, [bb].concat(Yb)), Wb(bb)
        }))
      }
    }

    function nb(bb) {
      return "audio/*" === bb || "video/*" === bb || "image/*" === bb || "text/*" === bb || /\w+\/[-+.\w]+/g.test(bb)
    }

    function vb(bb) {
      return /^.*\.[\w]+$/.test(bb)
    }
    var Rb = ["children"],
      db = ["open"],
      bL = ["refKey", "role", "onKeyDown", "onFocus", "onBlur", "onClick", "onDragEnter", "onDragOver", "onDragLeave", "onDrop"],
      LL = ["refKey", "onChange", "onClick"];

    function QL(bb) {
      return function(bb) {
        if (Array.isArray(bb)) return HL(bb)
      }(bb) || function(bb) {
        if ("undefined" !== typeof Symbol && null != bb[Symbol.iterator] || null != bb["@@iterator"]) return Array.from(bb)
      }(bb) || VL(bb) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function YL(bb, Lb) {
      return function(bb) {
        if (Array.isArray(bb)) return bb
      }(bb) || function(bb, Lb) {
        var Qb = null == bb ? null : "undefined" !== typeof Symbol && bb[Symbol.iterator] || bb["@@iterator"];
        if (null == Qb) return;
        var Yb, Vb, Hb = [],
          Sb = !0,
          rb = !1;
        try {
          for (Qb = Qb.call(bb); !(Sb = (Yb = Qb.next()).done) && (Hb.push(Yb.value), !Lb || Hb.length !== Lb); Sb = !0);
        } catch (fb) {
          rb = !0, Vb = fb
        } finally {
          try {
            Sb || null == Qb.return || Qb.return()
          } finally {
            if (rb) throw Vb
          }
        }
        return Hb
      }(bb, Lb) || VL(bb, Lb) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function VL(bb, Lb) {
      if (bb) {
        if ("string" === typeof bb) return HL(bb, Lb);
        var Qb = Object.prototype.toString.call(bb).slice(8, -1);
        return "Object" === Qb && bb.constructor && (Qb = bb.constructor.name), "Map" === Qb || "Set" === Qb ? Array.from(bb) : "Arguments" === Qb || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Qb) ? HL(bb, Lb) : void 0
      }
    }

    function HL(bb, Lb) {
      (null == Lb || Lb > bb.length) && (Lb = bb.length);
      for (var Qb = 0, Yb = new Array(Lb); Qb < Lb; Qb++) Yb[Qb] = bb[Qb];
      return Yb
    }

    function SL(bb, Lb) {
      var Qb = Object.keys(bb);
      if (Object.getOwnPropertySymbols) {
        var Yb = Object.getOwnPropertySymbols(bb);
        Lb && (Yb = Yb.filter((function(Lb) {
          return Object.getOwnPropertyDescriptor(bb, Lb).enumerable
        }))), Qb.push.apply(Qb, Yb)
      }
      return Qb
    }

    function rL(bb) {
      for (var Lb = 1; Lb < arguments.length; Lb++) {
        var Qb = null != arguments[Lb] ? arguments[Lb] : {};
        Lb % 2 ? SL(Object(Qb), !0).forEach((function(Lb) {
          fL(bb, Lb, Qb[Lb])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(bb, Object.getOwnPropertyDescriptors(Qb)) : SL(Object(Qb)).forEach((function(Lb) {
          Object.defineProperty(bb, Lb, Object.getOwnPropertyDescriptor(Qb, Lb))
        }))
      }
      return bb
    }

    function fL(bb, Lb, Qb) {
      return Lb in bb ? Object.defineProperty(bb, Lb, {
        value: Qb,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : bb[Lb] = Qb, bb
    }

    function mL(bb, Lb) {
      if (null == bb) return {};
      var Qb, Yb, Vb = function(bb, Lb) {
        if (null == bb) return {};
        var Qb, Yb, Vb = {},
          Hb = Object.keys(bb);
        for (Yb = 0; Yb < Hb.length; Yb++) Qb = Hb[Yb], Lb.indexOf(Qb) >= 0 || (Vb[Qb] = bb[Qb]);
        return Vb
      }(bb, Lb);
      if (Object.getOwnPropertySymbols) {
        var Hb = Object.getOwnPropertySymbols(bb);
        for (Yb = 0; Yb < Hb.length; Yb++) Qb = Hb[Yb], Lb.indexOf(Qb) >= 0 || Object.prototype.propertyIsEnumerable.call(bb, Qb) && (Vb[Qb] = bb[Qb])
      }
      return Vb
    }
    var AL = (0, Yb.forwardRef)((function(bb, Lb) {
      var Qb = bb.children,
        Vb = XL(mL(bb, Rb)),
        Hb = Vb.open,
        Sb = mL(Vb, db);
      return (0, Yb.useImperativeHandle)(Lb, (function() {
        return {
          open: Hb
        }
      }), [Hb]), Yb.createElement(Yb.Fragment, null, Qb(rL(rL({}, Sb), {}, {
        open: Hb
      })))
    }));
    AL.displayName = "Dropzone";
    var FL = {
      disabled: !1,
      getFilesFromEvent: function(bb) {
        return Sb(this, void 0, void 0, (function() {
          return rb(this, (function(Lb) {
            return Xb(bb) && Xb(bb.dataTransfer) ? [2, kb(bb.dataTransfer, bb.type)] : function(bb) {
              return Xb(bb) && Xb(bb.target)
            }(bb) ? [2, Gb(bb)] : Array.isArray(bb) && bb.every((function(bb) {
              return "getFile" in bb && "function" === typeof bb.getFile
            })) ? [2, Tb(bb)] : [2, []]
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
    AL.defaultProps = FL, AL.propTypes = {
      children: Hb().func,
      accept: Hb().objectOf(Hb().arrayOf(Hb().string)),
      multiple: Hb().bool,
      preventDropOnDocument: Hb().bool,
      noClick: Hb().bool,
      noKeyboard: Hb().bool,
      noDrag: Hb().bool,
      noDragEventsBubbling: Hb().bool,
      minSize: Hb().number,
      maxSize: Hb().number,
      maxFiles: Hb().number,
      disabled: Hb().bool,
      getFilesFromEvent: Hb().func,
      onFileDialogCancel: Hb().func,
      onFileDialogOpen: Hb().func,
      useFsAccessApi: Hb().bool,
      autoFocus: Hb().bool,
      onDragEnter: Hb().func,
      onDragLeave: Hb().func,
      onDragOver: Hb().func,
      onDrop: Hb().func,
      onDropAccepted: Hb().func,
      onDropRejected: Hb().func,
      onError: Hb().func,
      validator: Hb().func
    };
    var wL = {
      sE: !1,
      isFileDialogActive: !1,
      isDragActive: !1,
      isDragAccept: !1,
      isDragReject: !1,
      acceptedFiles: [],
      fileRejections: []
    };

    function XL() {
      var bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        Lb = rL(rL({}, FL), bb),
        Qb = Lb.accept,
        Vb = Lb.disabled,
        Hb = Lb.getFilesFromEvent,
        Sb = Lb.maxSize,
        rb = Lb.minSize,
        fb = Lb.multiple,
        mb = Lb.maxFiles,
        Ab = Lb.onDragEnter,
        Fb = Lb.onDragLeave,
        wb = Lb.onDragOver,
        Xb = Lb.onDrop,
        Gb = Lb.onDropAccepted,
        Tb = Lb.onDropRejected,
        kb = Lb.onFileDialogCancel,
        ib = Lb.onFileDialogOpen,
        ab = Lb.useFsAccessApi,
        lb = Lb.autoFocus,
        Nb = Lb.preventDropOnDocument,
        sb = Lb.noClick,
        xb = Lb.noKeyboard,
        zb = Lb.noDrag,
        Pb = Lb.noDragEventsBubbling,
        gb = Lb.onError,
        eb = Lb.validator,
        ob = (0, Yb.useMemo)((function() {
          return function(bb) {
            if (yb(bb)) return Object.entries(bb).reduce((function(bb, Lb) {
              var Qb = Mb(Lb, 2),
                Yb = Qb[0],
                Vb = Qb[1];
              return [].concat(Jb(bb), [Yb], Jb(Vb))
            }), []).filter((function(bb) {
              return nb(bb) || vb(bb)
            })).join(",")
          }(Qb)
        }), [Qb]),
        jb = (0, Yb.useMemo)((function() {
          return function(bb) {
            return yb(bb) ? [{
              description: "Files",
              accept: Object.entries(bb).filter((function(bb) {
                var Lb = Mb(bb, 2),
                  Qb = Lb[0],
                  Yb = Lb[1],
                  Vb = !0;
                return nb(Qb) || (console.warn('Skipped "'.concat(Qb, '" because it is not a valid MIME type. Check https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types/Common_types for a list of valid MIME types.')), Vb = !1), Array.isArray(Yb) && Yb.every(vb) || (console.warn('Skipped "'.concat(Qb, '" because an invalid file extension was provided.')), Vb = !1), Vb
              })).reduce((function(bb, Lb) {
                var Qb = Mb(Lb, 2),
                  Yb = Qb[0],
                  Vb = Qb[1];
                return Kb(Kb({}, bb), {}, pb({}, Yb, Vb))
              }), {})
            }] : bb
          }(Qb)
        }), [Qb]),
        Ib = (0, Yb.useMemo)((function() {
          return "function" === typeof ib ? ib : TL
        }), [ib]),
        Eb = (0, Yb.useMemo)((function() {
          return "function" === typeof kb ? kb : TL
        }), [kb]),
        Ob = (0, Yb.useRef)(null),
        Bb = (0, Yb.useRef)(null),
        hb = YL((0, Yb.useReducer)(GL, wL), 2),
        tb = hb[0],
        Cb = hb[1],
        Rb = tb.sE,
        db = tb.isFileDialogActive,
        VL = (0, Yb.useRef)("undefined" !== typeof window && window.isSecureContext && ab && "showOpenFilePicker" in window),
        HL = function() {
          !VL.current && db && setTimeout((function() {
            Bb.current && (Bb.current.files.length || (Cb({
              type: "closeDialog"
            }), Eb()))
          }), 300)
        };
      (0, Yb.useEffect)((function() {
        return window.addEventListener("focus", HL, !1),
          function() {
            window.removeEventListener("focus", HL, !1)
          }
      }), [Bb, db, Eb, VL]);
      var SL = (0, Yb.useRef)([]),
        AL = function(bb) {
          Ob.current && Ob.current.contains(bb.target) || (bb.preventDefault(), SL.current = [])
        };
      (0, Yb.useEffect)((function() {
        return Nb && (document.addEventListener("dragover", Ub, !1), document.addEventListener("drop", AL, !1)),
          function() {
            Nb && (document.removeEventListener("dragover", Ub), document.removeEventListener("drop", AL))
          }
      }), [Ob, Nb]), (0, Yb.useEffect)((function() {
        return !Vb && lb && Ob.current && Ob.current.focus(),
          function() {}
      }), [Ob, lb, Vb]);
      var XL = (0, Yb.useCallback)((function(bb) {
          gb ? gb(bb) : console.error(bb)
        }), [gb]),
        kL = (0, Yb.useCallback)((function(bb) {
          bb.preventDefault(), bb.persist(), pL(bb), SL.current = [].concat(QL(SL.current), [bb.target]), Db(bb) && Promise.resolve(Hb(bb)).then((function(Lb) {
            if (!Wb(bb) || Pb) {
              var Qb = Lb.length,
                Yb = Qb > 0 && function(bb) {
                  var Lb = bb.files,
                    Qb = bb.accept,
                    Yb = bb.minSize,
                    Vb = bb.maxSize,
                    Hb = bb.multiple,
                    Sb = bb.maxFiles,
                    rb = bb.validator;
                  return !(!Hb && Lb.length > 1 || Hb && Sb >= 1 && Lb.length > Sb) && Lb.every((function(bb) {
                    var Lb = Mb(ub(bb, Qb), 1)[0],
                      Hb = Mb(cb(bb, Yb, Vb), 1)[0],
                      Sb = rb ? rb(bb) : null;
                    return Lb && Hb && !Sb
                  }))
                }({
                  files: Lb,
                  accept: ob,
                  minSize: rb,
                  maxSize: Sb,
                  multiple: fb,
                  maxFiles: mb,
                  validator: eb
                });
              Cb({
                isDragAccept: Yb,
                isDragReject: Qb > 0 && !Yb,
                isDragActive: !0,
                type: "setDraggedFiles"
              }), Ab && Ab(bb)
            }
          })).catch((function(bb) {
            return XL(bb)
          }))
        }), [Hb, Ab, XL, Pb, ob, rb, Sb, fb, mb, eb]),
        iL = (0, Yb.useCallback)((function(bb) {
          bb.preventDefault(), bb.persist(), pL(bb);
          var Lb = Db(bb);
          if (Lb && bb.dataTransfer) try {
            bb.dataTransfer.dropEffect = "copy"
          } catch (Qb) {}
          return Lb && wb && wb(bb), !1
        }), [wb, Pb]),
        aL = (0, Yb.useCallback)((function(bb) {
          bb.preventDefault(), bb.persist(), pL(bb);
          var Lb = SL.current.filter((function(bb) {
              return Ob.current && Ob.current.contains(bb)
            })),
            Qb = Lb.indexOf(bb.target); - 1 !== Qb && Lb.splice(Qb, 1), SL.current = Lb, Lb.length > 0 || (Cb({
            type: "setDraggedFiles",
            isDragActive: !1,
            isDragAccept: !1,
            isDragReject: !1
          }), Db(bb) && Fb && Fb(bb))
        }), [Ob, Fb, Pb]),
        lL = (0, Yb.useCallback)((function(bb, Lb) {
          var Qb = [],
            Yb = [];
          bb.forEach((function(bb) {
            var Lb = YL(ub(bb, ob), 2),
              Vb = Lb[0],
              Hb = Lb[1],
              fb = YL(cb(bb, rb, Sb), 2),
              mb = fb[0],
              Ab = fb[1],
              Fb = eb ? eb(bb) : null;
            if (Vb && mb && !Fb) Qb.push(bb);
            else {
              var wb = [Hb, Ab];
              Fb && (wb = wb.concat(Fb)), Yb.push({
                file: bb,
                errors: wb.filter((function(bb) {
                  return bb
                }))
              })
            }
          })), (!fb && Qb.length > 1 || fb && mb >= 1 && Qb.length > mb) && (Qb.forEach((function(bb) {
            Yb.push({
              file: bb,
              errors: [qb]
            })
          })), Qb.splice(0)), Cb({
            acceptedFiles: Qb,
            fileRejections: Yb,
            type: "setFiles"
          }), Xb && Xb(Qb, Yb, Lb), Yb.length > 0 && Tb && Tb(Yb, Lb), Qb.length > 0 && Gb && Gb(Qb, Lb)
        }), [Cb, fb, ob, rb, Sb, mb, Xb, Gb, Tb, eb]),
        NL = (0, Yb.useCallback)((function(bb) {
          bb.preventDefault(), bb.persist(), pL(bb), SL.current = [], Db(bb) && Promise.resolve(Hb(bb)).then((function(Lb) {
            Wb(bb) && !Pb || lL(Lb, bb)
          })).catch((function(bb) {
            return XL(bb)
          })), Cb({
            type: "reset"
          })
        }), [Hb, lL, XL, Pb]),
        sL = (0, Yb.useCallback)((function() {
          if (VL.current) {
            Cb({
              type: "openDialog"
            }), Ib();
            var bb = {
              multiple: fb,
              types: jb
            };
            window.showOpenFilePicker(bb).then((function(bb) {
              return Hb(bb)
            })).then((function(bb) {
              lL(bb, null), Cb({
                type: "closeDialog"
              })
            })).catch((function(bb) {
              var Lb;
              (Lb = bb) instanceof DOMException && ("AbortError" === Lb.name || Lb.code === Lb.ABORT_ERR) ? (Eb(bb), Cb({
                type: "closeDialog"
              })) : ! function(bb) {
                return bb instanceof DOMException && ("SecurityError" === bb.name || bb.code === bb.SECURITY_ERR)
              }(bb) ? XL(bb) : (VL.current = !1, Bb.current ? (Bb.current.value = null, Bb.current.click()) : XL(new Error("Cannot open the file picker because the https://developer.mozilla.org/en-US/docs/Web/API/File_System_Access_API is not supported and no <input> was provided.")))
            }))
          } else Bb.current && (Cb({
            type: "openDialog"
          }), Ib(), Bb.current.value = null, Bb.current.click())
        }), [Cb, Ib, Eb, ab, lL, XL, jb, fb]),
        xL = (0, Yb.useCallback)((function(bb) {
          Ob.current && Ob.current.isEqualNode(bb.target) && (" " !== bb.key && "Enter" !== bb.key && 32 !== bb.keyCode && 13 !== bb.keyCode || (bb.preventDefault(), sL()))
        }), [Ob, sL]),
        zL = (0, Yb.useCallback)((function() {
          Cb({
            type: "focus"
          })
        }), []),
        PL = (0, Yb.useCallback)((function() {
          Cb({
            type: "blur"
          })
        }), []),
        gL = (0, Yb.useCallback)((function() {
          sb || (! function() {
            var bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window.navigator.userAgent;
            return function(bb) {
              return -1 !== bb.indexOf("MSIE") || -1 !== bb.indexOf("Trident/")
            }(bb) || function(bb) {
              return -1 !== bb.indexOf("Edge/")
            }(bb)
          }() ? sL() : setTimeout(sL, 0))
        }), [sb, sL]),
        JL = function(bb) {
          return Vb ? null : bb
        },
        eL = function(bb) {
          return xb ? null : JL(bb)
        },
        KL = function(bb) {
          return zb ? null : JL(bb)
        },
        pL = function(bb) {
          Pb && bb.stopPropagation()
        },
        ML = (0, Yb.useMemo)((function() {
          return function() {
            var bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
              Lb = bb.refKey,
              Qb = void 0 === Lb ? "ref" : Lb,
              Yb = bb.role,
              Hb = bb.onKeyDown,
              Sb = bb.onFocus,
              rb = bb.onBlur,
              fb = bb.onClick,
              mb = bb.onDragEnter,
              Ab = bb.onDragOver,
              Fb = bb.onDragLeave,
              wb = bb.onDrop,
              Xb = mL(bb, bL);
            return rL(rL(fL({
              onKeyDown: eL(Zb(Hb, xL)),
              onFocus: eL(Zb(Sb, zL)),
              onBlur: eL(Zb(rb, PL)),
              onClick: JL(Zb(fb, gL)),
              onDragEnter: KL(Zb(mb, kL)),
              onDragOver: KL(Zb(Ab, iL)),
              onDragLeave: KL(Zb(Fb, aL)),
              onDrop: KL(Zb(wb, NL)),
              role: "string" === typeof Yb && "" !== Yb ? Yb : "presentation"
            }, Qb, Ob), Vb || xb ? {} : {
              tabIndex: 0
            }), Xb)
          }
        }), [Ob, xL, zL, PL, gL, kL, iL, aL, NL, xb, zb, Vb]),
        oL = (0, Yb.useCallback)((function(bb) {
          bb.stopPropagation()
        }), []),
        jL = (0, Yb.useMemo)((function() {
          return function() {
            var bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
              Lb = bb.refKey,
              Qb = void 0 === Lb ? "ref" : Lb,
              Yb = bb.onChange,
              Vb = bb.onClick,
              Hb = mL(bb, LL);
            return rL(rL({}, fL({
              accept: ob,
              multiple: fb,
              type: "file",
              style: {
                display: "none"
              },
              onChange: JL(Zb(Yb, NL)),
              onClick: JL(Zb(Vb, oL)),
              tabIndex: -1
            }, Qb, Bb)), Hb)
          }
        }), [Bb, Qb, fb, NL, Vb]);
      return rL(rL({}, tb), {}, {
        sE: Rb && !Vb,
        getRootProps: ML,
        getInputProps: jL,
        rootRef: Ob,
        inputRef: Bb,
        open: JL(sL)
      })
    }

    function GL(bb, Lb) {
      switch (Lb.type) {
        case "focus":
          return rL(rL({}, bb), {}, {
            sE: !0
          });
        case "blur":
          return rL(rL({}, bb), {}, {
            sE: !1
          });
        case "openDialog":
          return rL(rL({}, wL), {}, {
            isFileDialogActive: !0
          });
        case "closeDialog":
          return rL(rL({}, bb), {}, {
            isFileDialogActive: !1
          });
        case "setDraggedFiles":
          return rL(rL({}, bb), {}, {
            isDragActive: Lb.isDragActive,
            isDragAccept: Lb.isDragAccept,
            isDragReject: Lb.isDragReject
          });
        case "setFiles":
          return rL(rL({}, bb), {}, {
            acceptedFiles: Lb.acceptedFiles,
            fileRejections: Lb.fileRejections
          });
        case "reset":
          return rL({}, wL);
        default:
          return bb
      }
    }

    function TL() {}
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);