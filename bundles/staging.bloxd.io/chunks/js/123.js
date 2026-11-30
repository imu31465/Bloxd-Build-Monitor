export const id = 123;
export const ids = [123];
export const modules = {
  6113: (ss, Qs) => {
    Qs.e = function(ss, Qs) {
      if (ss && Qs) {
        var fs = Array.isArray(Qs) ? Qs : Qs.split(","),
          Ts = ss.name || "",
          ws = (ss.type || "").toLowerCase(),
          Ds = ws.replace(/\/.*$/, "");
        return fs.some((function(ss) {
          var Qs = ss.trim().toLowerCase();
          return "." === Qs.charAt(0) ? Ts.toLowerCase().endsWith(Qs) : Qs.endsWith("/*") ? Ds === Qs.replace(/\/.*$/, "") : ws === Qs
        }))
      }
      return !0
    }
  },
  6099: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => AQ
    });
    var Ts = fs(53),
      ws = fs(6102),
      Ds = fs.n(ws);

    function Ks(ss, Qs, fs, Ts) {
      return new(fs || (fs = Promise))((function(ws, Ds) {
        function Ks(ss) {
          try {
            Fs(Ts.next(ss))
          } catch (Qs) {
            Ds(Qs)
          }
        }

        function ls(ss) {
          try {
            Fs(Ts.throw(ss))
          } catch (Qs) {
            Ds(Qs)
          }
        }

        function Fs(ss) {
          var Qs;
          ss.done ? ws(ss.value) : (Qs = ss.value, Qs instanceof fs ? Qs : new fs((function(ss) {
            ss(Qs)
          }))).then(Ks, ls)
        }
        Fs((Ts = Ts.apply(ss, Qs || [])).next())
      }))
    }

    function ls(ss, Qs) {
      var fs, Ts, ws, Ds, Ks = {
        label: 0,
        sent: function() {
          if (1 & ws[0]) throw ws[1];
          return ws[1]
        },
        trys: [],
        ops: []
      };
      return Ds = {
        next: ls(0),
        throw: ls(1),
        return: ls(2)
      }, "function" === typeof Symbol && (Ds[Symbol.iterator] = function() {
        return this
      }), Ds;

      function ls(ls) {
        return function(Fs) {
          return function(ls) {
            if (fs) throw new TypeError("Generator is already executing.");
            for (; Ds && (Ds = 0, ls[0] && (Ks = 0)), Ks;) try {
              if (fs = 1, Ts && (ws = 2 & ls[0] ? Ts.return : ls[0] ? Ts.throw || ((ws = Ts.return) && ws.call(Ts), 0) : Ts.next) && !(ws = ws.call(Ts, ls[1])).done) return ws;
              switch (Ts = 0, ws && (ls = [2 & ls[0], ws.value]), ls[0]) {
                case 0:
                case 1:
                  ws = ls;
                  break;
                case 4:
                  return Ks.label++, {
                    value: ls[1],
                    done: !1
                  };
                case 5:
                  Ks.label++, Ts = ls[1], ls = [0];
                  continue;
                case 7:
                  ls = Ks.ops.pop(), Ks.trys.pop();
                  continue;
                default:
                  if (!(ws = (ws = Ks.trys).length > 0 && ws[ws.length - 1]) && (6 === ls[0] || 2 === ls[0])) {
                    Ks = 0;
                    continue
                  }
                  if (3 === ls[0] && (!ws || ls[1] > ws[0] && ls[1] < ws[3])) {
                    Ks.label = ls[1];
                    break
                  }
                  if (6 === ls[0] && Ks.label < ws[1]) {
                    Ks.label = ws[1], ws = ls;
                    break
                  }
                  if (ws && Ks.label < ws[2]) {
                    Ks.label = ws[2], Ks.ops.push(ls);
                    break
                  }
                  ws[2] && Ks.ops.pop(), Ks.trys.pop();
                  continue
              }
              ls = Qs.call(ss, Ks)
            } catch (Fs) {
              ls = [6, Fs], Ts = 0
            } finally {
              fs = ws = 0
            }
            if (5 & ls[0]) throw ls[1];
            return {
              value: ls[0] ? ls[1] : void 0,
              done: !0
            }
          }([ls, Fs])
        }
      }
    }
    Object.create;

    function Fs(ss, Qs) {
      var fs = "function" === typeof Symbol && ss[Symbol.iterator];
      if (!fs) return ss;
      var Ts, ws, Ds = fs.call(ss),
        Ks = [];
      try {
        for (;
          (void 0 === Qs || Qs-- > 0) && !(Ts = Ds.next()).done;) Ks.push(Ts.value)
      } catch (ls) {
        ws = {
          error: ls
        }
      } finally {
        try {
          Ts && !Ts.done && (fs = Ds.return) && fs.call(Ds)
        } finally {
          if (ws) throw ws.error
        }
      }
      return Ks
    }

    function vs(ss, Qs, fs) {
      if (fs || 2 === arguments.length)
        for (var Ts, ws = 0, Ds = Qs.length; ws < Ds; ws++) !Ts && ws in Qs || (Ts || (Ts = Array.prototype.slice.call(Qs, 0, ws)), Ts[ws] = Qs[ws]);
      return ss.concat(Ts || Array.prototype.slice.call(Qs))
    }
    Object.create;
    "function" === typeof SuppressedError && SuppressedError;
    var Us = new Map([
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
      ["iK", "application/vnd.ms-outlook"]
    ]);

    function Hs(ss, Qs) {
      var fs = function(ss) {
        var Qs = ss.name;
        if (Qs && -1 !== Qs.lastIndexOf(".") && !ss.type) {
          var fs = Qs.split(".").pop().toLowerCase(),
            Ts = Us.get(fs);
          Ts && Object.defineProperty(ss, "type", {
            value: Ts,
            writable: !1,
            configurable: !1,
            enumerable: !0
          })
        }
        return ss
      }(ss);
      if ("string" !== typeof fs.path) {
        var Ts = ss.webkitRelativePath;
        Object.defineProperty(fs, "path", {
          value: "string" === typeof Qs ? Qs : "string" === typeof Ts && Ts.length > 0 ? Ts : ss.name,
          writable: !1,
          configurable: !1,
          enumerable: !0
        })
      }
      return fs
    }
    var as = [".DS_Store", "Thumbs.db"];

    function Bs(ss) {
      return "object" === typeof ss && null !== ss
    }

    function Os(ss) {
      return es(ss.target.files).map((function(ss) {
        return Hs(ss)
      }))
    }

    function As(ss) {
      return Ks(this, void 0, void 0, (function() {
        return ls(this, (function(Qs) {
          switch (Qs.label) {
            case 0:
              return [4, Promise.all(ss.map((function(ss) {
                return ss.getFile()
              })))];
            case 1:
              return [2, Qs.sent().map((function(ss) {
                return Hs(ss)
              }))]
          }
        }))
      }))
    }

    function Ms(ss, Qs) {
      return Ks(this, void 0, void 0, (function() {
        var fs;
        return ls(this, (function(Ts) {
          switch (Ts.label) {
            case 0:
              return ss.items ? (fs = es(ss.items).filter((function(ss) {
                return "file" === ss.kind
              })), "drop" !== Qs ? [2, fs] : [4, Promise.all(fs.map(ns))]) : [3, 2];
            case 1:
              return [2, ys(Ns(Ts.sent()))];
            case 2:
              return [2, ys(es(ss.files).map((function(ss) {
                return Hs(ss)
              })))]
          }
        }))
      }))
    }

    function ys(ss) {
      return ss.filter((function(ss) {
        return -1 === as.indexOf(ss.name)
      }))
    }

    function es(ss) {
      if (null === ss) return [];
      for (var Qs = [], fs = 0; fs < ss.length; fs++) {
        var Ts = ss[fs];
        Qs.push(Ts)
      }
      return Qs
    }

    function ns(ss) {
      if ("function" !== typeof ss.webkitGetAsEntry) return cs(ss);
      var Qs = ss.webkitGetAsEntry();
      return Qs && Qs.isDirectory ? Cs(Qs) : cs(ss)
    }

    function Ns(ss) {
      return ss.reduce((function(ss, Qs) {
        return vs(vs([], Fs(ss), !1), Fs(Array.isArray(Qs) ? Ns(Qs) : [Qs]), !1)
      }), [])
    }

    function cs(ss) {
      var Qs = ss.getAsFile();
      if (!Qs) return Promise.reject("".concat(ss, " is not a File"));
      var fs = Hs(Qs);
      return Promise.resolve(fs)
    }

    function Gs(ss) {
      return Ks(this, void 0, void 0, (function() {
        return ls(this, (function(Qs) {
          return [2, ss.isDirectory ? Cs(ss) : ks(ss)]
        }))
      }))
    }

    function Cs(ss) {
      var Qs = ss.createReader();
      return new Promise((function(ss, fs) {
        var Ts = [];
        ! function ws() {
          var Ds = this;
          Qs.readEntries((function(Qs) {
            return Ks(Ds, void 0, void 0, (function() {
              var Ds, Ks, Fs;
              return ls(this, (function(ls) {
                switch (ls.label) {
                  case 0:
                    if (Qs.length) return [3, 5];
                    ls.label = 1;
                  case 1:
                    return ls.trys.push([1, 3, , 4]), [4, Promise.all(Ts)];
                  case 2:
                    return Ds = ls.sent(), ss(Ds), [3, 4];
                  case 3:
                    return Ks = ls.sent(), fs(Ks), [3, 4];
                  case 4:
                    return [3, 6];
                  case 5:
                    Fs = Promise.all(Qs.map(Gs)), Ts.push(Fs), ws(), ls.label = 6;
                  case 6:
                    return [2]
                }
              }))
            }))
          }), (function(ss) {
            fs(ss)
          }))
        }()
      }))
    }

    function ks(ss) {
      return Ks(this, void 0, void 0, (function() {
        return ls(this, (function(Qs) {
          return [2, new Promise((function(Qs, fs) {
            ss.file((function(fs) {
              var Ts = Hs(fs, ss.fullPath);
              Qs(Ts)
            }), (function(ss) {
              fs(ss)
            }))
          }))]
        }))
      }))
    }
    var hs = fs(6113);

    function Zs(ss) {
      return function(ss) {
        if (Array.isArray(ss)) return Is(ss)
      }(ss) || function(ss) {
        if ("undefined" !== typeof Symbol && null != ss[Symbol.iterator] || null != ss["@@iterator"]) return Array.from(ss)
      }(ss) || us(ss) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Ls(ss, Qs) {
      var fs = Object.keys(ss);
      if (Object.getOwnPropertySymbols) {
        var Ts = Object.getOwnPropertySymbols(ss);
        Qs && (Ts = Ts.filter((function(Qs) {
          return Object.getOwnPropertyDescriptor(ss, Qs).enumerable
        }))), fs.push.apply(fs, Ts)
      }
      return fs
    }

    function ds(ss) {
      for (var Qs = 1; Qs < arguments.length; Qs++) {
        var fs = null != arguments[Qs] ? arguments[Qs] : {};
        Qs % 2 ? Ls(Object(fs), !0).forEach((function(Qs) {
          ts(ss, Qs, fs[Qs])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ss, Object.getOwnPropertyDescriptors(fs)) : Ls(Object(fs)).forEach((function(Qs) {
          Object.defineProperty(ss, Qs, Object.getOwnPropertyDescriptor(fs, Qs))
        }))
      }
      return ss
    }

    function ts(ss, Qs, fs) {
      return Qs in ss ? Object.defineProperty(ss, Qs, {
        value: fs,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ss[Qs] = fs, ss
    }

    function rs(ss, Qs) {
      return function(ss) {
        if (Array.isArray(ss)) return ss
      }(ss) || function(ss, Qs) {
        var fs = null == ss ? null : "undefined" !== typeof Symbol && ss[Symbol.iterator] || ss["@@iterator"];
        if (null == fs) return;
        var Ts, ws, Ds = [],
          Ks = !0,
          ls = !1;
        try {
          for (fs = fs.call(ss); !(Ks = (Ts = fs.next()).done) && (Ds.push(Ts.value), !Qs || Ds.length !== Qs); Ks = !0);
        } catch (Fs) {
          ls = !0, ws = Fs
        } finally {
          try {
            Ks || null == fs.return || fs.return()
          } finally {
            if (ls) throw ws
          }
        }
        return Ds
      }(ss, Qs) || us(ss, Qs) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function us(ss, Qs) {
      if (ss) {
        if ("string" === typeof ss) return Is(ss, Qs);
        var fs = Object.prototype.toString.call(ss).slice(8, -1);
        return "Object" === fs && ss.constructor && (fs = ss.constructor.name), "Map" === fs || "Set" === fs ? Array.from(ss) : "Arguments" === fs || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(fs) ? Is(ss, Qs) : void 0
      }
    }

    function Is(ss, Qs) {
      (null == Qs || Qs > ss.length) && (Qs = ss.length);
      for (var fs = 0, Ts = new Array(Qs); fs < Qs; fs++) Ts[fs] = ss[fs];
      return Ts
    }
    var ps = "file-invalid-type",
      xs = "file-too-large",
      qs = "file-too-small",
      ms = "too-many-files",
      is = function(ss) {
        ss = Array.isArray(ss) && 1 === ss.length ? ss[0] : ss;
        var Qs = Array.isArray(ss) ? "one of ".concat(ss.join(", ")) : ss;
        return {
          code: ps,
          message: "File type must be ".concat(Qs)
        }
      },
      Vs = function(ss) {
        return {
          code: xs,
          message: "File is larger than ".concat(ss, " ").concat(1 === ss ? "byte" : "bytes")
        }
      },
      Es = function(ss) {
        return {
          code: qs,
          message: "File is smaller than ".concat(ss, " ").concat(1 === ss ? "byte" : "bytes")
        }
      },
      zs = {
        code: ms,
        message: "Too many files"
      };

    function Ys(ss, Qs) {
      var fs = "application/x-moz-file" === ss.type || (0, hs.e)(ss, Qs);
      return [fs, fs ? null : is(Qs)]
    }

    function gs(ss, Qs, fs) {
      if (bs(ss.size))
        if (bs(Qs) && bs(fs)) {
          if (ss.size > fs) return [!1, Vs(fs)];
          if (ss.size < Qs) return [!1, Es(Qs)]
        } else {
          if (bs(Qs) && ss.size < Qs) return [!1, Es(Qs)];
          if (bs(fs) && ss.size > fs) return [!1, Vs(fs)]
        } return [!0, null]
    }

    function bs(ss) {
      return void 0 !== ss && null !== ss
    }

    function Ws(ss) {
      return "function" === typeof ss.isPropagationStopped ? ss.isPropagationStopped() : "undefined" !== typeof ss.cancelBubble && ss.cancelBubble
    }

    function Xs(ss) {
      return ss.dataTransfer ? Array.prototype.some.call(ss.dataTransfer.types, (function(ss) {
        return "Files" === ss || "application/x-moz-file" === ss
      })) : !!ss.target && !!ss.target.files
    }

    function Rs(ss) {
      ss.preventDefault()
    }

    function Ps() {
      for (var ss = arguments.length, Qs = new Array(ss), fs = 0; fs < ss; fs++) Qs[fs] = arguments[fs];
      return function(ss) {
        for (var fs = arguments.length, Ts = new Array(fs > 1 ? fs - 1 : 0), ws = 1; ws < fs; ws++) Ts[ws - 1] = arguments[ws];
        return Qs.some((function(Qs) {
          return !Ws(ss) && Qs && Qs.apply(void 0, [ss].concat(Ts)), Ws(ss)
        }))
      }
    }

    function os(ss) {
      return "audio/*" === ss || "video/*" === ss || "image/*" === ss || "text/*" === ss || /\w+\/[-+.\w]+/g.test(ss)
    }

    function Ss(ss) {
      return /^.*\.[\w]+$/.test(ss)
    }
    var sQ = ["children"],
      QQ = ["open"],
      fQ = ["refKey", "role", "onKeyDown", "onFocus", "onBlur", "onClick", "onDragEnter", "onDragOver", "onDragLeave", "onDrop"],
      TQ = ["refKey", "onChange", "onClick"];

    function wQ(ss) {
      return function(ss) {
        if (Array.isArray(ss)) return lQ(ss)
      }(ss) || function(ss) {
        if ("undefined" !== typeof Symbol && null != ss[Symbol.iterator] || null != ss["@@iterator"]) return Array.from(ss)
      }(ss) || KQ(ss) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function DQ(ss, Qs) {
      return function(ss) {
        if (Array.isArray(ss)) return ss
      }(ss) || function(ss, Qs) {
        var fs = null == ss ? null : "undefined" !== typeof Symbol && ss[Symbol.iterator] || ss["@@iterator"];
        if (null == fs) return;
        var Ts, ws, Ds = [],
          Ks = !0,
          ls = !1;
        try {
          for (fs = fs.call(ss); !(Ks = (Ts = fs.next()).done) && (Ds.push(Ts.value), !Qs || Ds.length !== Qs); Ks = !0);
        } catch (Fs) {
          ls = !0, ws = Fs
        } finally {
          try {
            Ks || null == fs.return || fs.return()
          } finally {
            if (ls) throw ws
          }
        }
        return Ds
      }(ss, Qs) || KQ(ss, Qs) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function KQ(ss, Qs) {
      if (ss) {
        if ("string" === typeof ss) return lQ(ss, Qs);
        var fs = Object.prototype.toString.call(ss).slice(8, -1);
        return "Object" === fs && ss.constructor && (fs = ss.constructor.name), "Map" === fs || "Set" === fs ? Array.from(ss) : "Arguments" === fs || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(fs) ? lQ(ss, Qs) : void 0
      }
    }

    function lQ(ss, Qs) {
      (null == Qs || Qs > ss.length) && (Qs = ss.length);
      for (var fs = 0, Ts = new Array(Qs); fs < Qs; fs++) Ts[fs] = ss[fs];
      return Ts
    }

    function FQ(ss, Qs) {
      var fs = Object.keys(ss);
      if (Object.getOwnPropertySymbols) {
        var Ts = Object.getOwnPropertySymbols(ss);
        Qs && (Ts = Ts.filter((function(Qs) {
          return Object.getOwnPropertyDescriptor(ss, Qs).enumerable
        }))), fs.push.apply(fs, Ts)
      }
      return fs
    }

    function vQ(ss) {
      for (var Qs = 1; Qs < arguments.length; Qs++) {
        var fs = null != arguments[Qs] ? arguments[Qs] : {};
        Qs % 2 ? FQ(Object(fs), !0).forEach((function(Qs) {
          UQ(ss, Qs, fs[Qs])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ss, Object.getOwnPropertyDescriptors(fs)) : FQ(Object(fs)).forEach((function(Qs) {
          Object.defineProperty(ss, Qs, Object.getOwnPropertyDescriptor(fs, Qs))
        }))
      }
      return ss
    }

    function UQ(ss, Qs, fs) {
      return Qs in ss ? Object.defineProperty(ss, Qs, {
        value: fs,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ss[Qs] = fs, ss
    }

    function HQ(ss, Qs) {
      if (null == ss) return {};
      var fs, Ts, ws = function(ss, Qs) {
        if (null == ss) return {};
        var fs, Ts, ws = {},
          Ds = Object.keys(ss);
        for (Ts = 0; Ts < Ds.length; Ts++) fs = Ds[Ts], Qs.indexOf(fs) >= 0 || (ws[fs] = ss[fs]);
        return ws
      }(ss, Qs);
      if (Object.getOwnPropertySymbols) {
        var Ds = Object.getOwnPropertySymbols(ss);
        for (Ts = 0; Ts < Ds.length; Ts++) fs = Ds[Ts], Qs.indexOf(fs) >= 0 || Object.prototype.propertyIsEnumerable.call(ss, fs) && (ws[fs] = ss[fs])
      }
      return ws
    }
    var aQ = (0, Ts.forwardRef)((function(ss, Qs) {
      var fs = ss.children,
        ws = AQ(HQ(ss, sQ)),
        Ds = ws.open,
        Ks = HQ(ws, QQ);
      return (0, Ts.useImperativeHandle)(Qs, (function() {
        return {
          open: Ds
        }
      }), [Ds]), Ts.createElement(Ts.Fragment, null, fs(vQ(vQ({}, Ks), {}, {
        open: Ds
      })))
    }));
    aQ.displayName = "Dropzone";
    var BQ = {
      disabled: !1,
      getFilesFromEvent: function(ss) {
        return Ks(this, void 0, void 0, (function() {
          return ls(this, (function(Qs) {
            return Bs(ss) && Bs(ss.dataTransfer) ? [2, Ms(ss.dataTransfer, ss.type)] : function(ss) {
              return Bs(ss) && Bs(ss.target)
            }(ss) ? [2, Os(ss)] : Array.isArray(ss) && ss.every((function(ss) {
              return "getFile" in ss && "function" === typeof ss.getFile
            })) ? [2, As(ss)] : [2, []]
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
    aQ.defaultProps = BQ, aQ.propTypes = {
      children: Ds().func,
      accept: Ds().objectOf(Ds().arrayOf(Ds().string)),
      multiple: Ds().bool,
      preventDropOnDocument: Ds().bool,
      noClick: Ds().bool,
      noKeyboard: Ds().bool,
      noDrag: Ds().bool,
      noDragEventsBubbling: Ds().bool,
      minSize: Ds().number,
      maxSize: Ds().number,
      maxFiles: Ds().number,
      disabled: Ds().bool,
      getFilesFromEvent: Ds().func,
      onFileDialogCancel: Ds().func,
      onFileDialogOpen: Ds().func,
      useFsAccessApi: Ds().bool,
      autoFocus: Ds().bool,
      onDragEnter: Ds().func,
      onDragLeave: Ds().func,
      onDragOver: Ds().func,
      onDrop: Ds().func,
      onDropAccepted: Ds().func,
      onDropRejected: Ds().func,
      onError: Ds().func,
      validator: Ds().func
    };
    var OQ = {
      Xx: !1,
      isFileDialogActive: !1,
      isDragActive: !1,
      isDragAccept: !1,
      isDragReject: !1,
      acceptedFiles: [],
      fileRejections: []
    };

    function AQ() {
      var ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        Qs = vQ(vQ({}, BQ), ss),
        fs = Qs.accept,
        ws = Qs.disabled,
        Ds = Qs.getFilesFromEvent,
        Ks = Qs.maxSize,
        ls = Qs.minSize,
        Fs = Qs.multiple,
        vs = Qs.maxFiles,
        Us = Qs.onDragEnter,
        Hs = Qs.onDragLeave,
        as = Qs.onDragOver,
        Bs = Qs.onDrop,
        Os = Qs.onDropAccepted,
        As = Qs.onDropRejected,
        Ms = Qs.onFileDialogCancel,
        ys = Qs.onFileDialogOpen,
        es = Qs.useFsAccessApi,
        ns = Qs.autoFocus,
        Ns = Qs.preventDropOnDocument,
        cs = Qs.noClick,
        Gs = Qs.noKeyboard,
        Cs = Qs.noDrag,
        ks = Qs.noDragEventsBubbling,
        hs = Qs.onError,
        Ls = Qs.validator,
        us = (0, Ts.useMemo)((function() {
          return function(ss) {
            if (bs(ss)) return Object.entries(ss).reduce((function(ss, Qs) {
              var fs = rs(Qs, 2),
                Ts = fs[0],
                ws = fs[1];
              return [].concat(Zs(ss), [Ts], Zs(ws))
            }), []).filter((function(ss) {
              return os(ss) || Ss(ss)
            })).join(",")
          }(fs)
        }), [fs]),
        Is = (0, Ts.useMemo)((function() {
          return function(ss) {
            return bs(ss) ? [{
              description: "Files",
              accept: Object.entries(ss).filter((function(ss) {
                var Qs = rs(ss, 2),
                  fs = Qs[0],
                  Ts = Qs[1],
                  ws = !0;
                return os(fs) || (console.warn('Skipped "'.concat(fs, '" because it is not a valid MIME type. Check https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types/Common_types for a list of valid MIME types.')), ws = !1), Array.isArray(Ts) && Ts.every(Ss) || (console.warn('Skipped "'.concat(fs, '" because an invalid file extension was provided.')), ws = !1), ws
              })).reduce((function(ss, Qs) {
                var fs = rs(Qs, 2),
                  Ts = fs[0],
                  ws = fs[1];
                return ds(ds({}, ss), {}, ts({}, Ts, ws))
              }), {})
            }] : ss
          }(fs)
        }), [fs]),
        ps = (0, Ts.useMemo)((function() {
          return "function" === typeof ys ? ys : yQ
        }), [ys]),
        xs = (0, Ts.useMemo)((function() {
          return "function" === typeof Ms ? Ms : yQ
        }), [Ms]),
        qs = (0, Ts.useRef)(null),
        ms = (0, Ts.useRef)(null),
        is = DQ((0, Ts.useReducer)(MQ, OQ), 2),
        Vs = is[0],
        Es = is[1],
        sQ = Vs.Xx,
        QQ = Vs.isFileDialogActive,
        KQ = (0, Ts.useRef)("undefined" !== typeof window && window.isSecureContext && es && "showOpenFilePicker" in window),
        lQ = function() {
          !KQ.current && QQ && setTimeout((function() {
            ms.current && (ms.current.files.length || (Es({
              type: "closeDialog"
            }), xs()))
          }), 300)
        };
      (0, Ts.useEffect)((function() {
        return window.addEventListener("focus", lQ, !1),
          function() {
            window.removeEventListener("focus", lQ, !1)
          }
      }), [ms, QQ, xs, KQ]);
      var FQ = (0, Ts.useRef)([]),
        aQ = function(ss) {
          qs.current && qs.current.contains(ss.target) || (ss.preventDefault(), FQ.current = [])
        };
      (0, Ts.useEffect)((function() {
        return Ns && (document.addEventListener("dragover", Rs, !1), document.addEventListener("drop", aQ, !1)),
          function() {
            Ns && (document.removeEventListener("dragover", Rs), document.removeEventListener("drop", aQ))
          }
      }), [qs, Ns]), (0, Ts.useEffect)((function() {
        return !ws && ns && qs.current && qs.current.focus(),
          function() {}
      }), [qs, ns, ws]);
      var AQ = (0, Ts.useCallback)((function(ss) {
          hs ? hs(ss) : console.error(ss)
        }), [hs]),
        eQ = (0, Ts.useCallback)((function(ss) {
          ss.preventDefault(), ss.persist(), JQ(ss), FQ.current = [].concat(wQ(FQ.current), [ss.target]), Xs(ss) && Promise.resolve(Ds(ss)).then((function(Qs) {
            if (!Ws(ss) || ks) {
              var fs = Qs.length,
                Ts = fs > 0 && function(ss) {
                  var Qs = ss.files,
                    fs = ss.accept,
                    Ts = ss.minSize,
                    ws = ss.maxSize,
                    Ds = ss.multiple,
                    Ks = ss.maxFiles,
                    ls = ss.validator;
                  return !(!Ds && Qs.length > 1 || Ds && Ks >= 1 && Qs.length > Ks) && Qs.every((function(ss) {
                    var Qs = rs(Ys(ss, fs), 1)[0],
                      Ds = rs(gs(ss, Ts, ws), 1)[0],
                      Ks = ls ? ls(ss) : null;
                    return Qs && Ds && !Ks
                  }))
                }({
                  files: Qs,
                  accept: us,
                  minSize: ls,
                  maxSize: Ks,
                  multiple: Fs,
                  maxFiles: vs,
                  validator: Ls
                });
              Es({
                isDragAccept: Ts,
                isDragReject: fs > 0 && !Ts,
                isDragActive: !0,
                type: "setDraggedFiles"
              }), Us && Us(ss)
            }
          })).catch((function(ss) {
            return AQ(ss)
          }))
        }), [Ds, Us, AQ, ks, us, ls, Ks, Fs, vs, Ls]),
        nQ = (0, Ts.useCallback)((function(ss) {
          ss.preventDefault(), ss.persist(), JQ(ss);
          var Qs = Xs(ss);
          if (Qs && ss.dataTransfer) try {
            ss.dataTransfer.dropEffect = "copy"
          } catch (fs) {}
          return Qs && as && as(ss), !1
        }), [as, ks]),
        NQ = (0, Ts.useCallback)((function(ss) {
          ss.preventDefault(), ss.persist(), JQ(ss);
          var Qs = FQ.current.filter((function(ss) {
              return qs.current && qs.current.contains(ss)
            })),
            fs = Qs.indexOf(ss.target); - 1 !== fs && Qs.splice(fs, 1), FQ.current = Qs, Qs.length > 0 || (Es({
            type: "setDraggedFiles",
            isDragActive: !1,
            isDragAccept: !1,
            isDragReject: !1
          }), Xs(ss) && Hs && Hs(ss))
        }), [qs, Hs, ks]),
        cQ = (0, Ts.useCallback)((function(ss, Qs) {
          var fs = [],
            Ts = [];
          ss.forEach((function(ss) {
            var Qs = DQ(Ys(ss, us), 2),
              ws = Qs[0],
              Ds = Qs[1],
              Fs = DQ(gs(ss, ls, Ks), 2),
              vs = Fs[0],
              Us = Fs[1],
              Hs = Ls ? Ls(ss) : null;
            if (ws && vs && !Hs) fs.push(ss);
            else {
              var as = [Ds, Us];
              Hs && (as = as.concat(Hs)), Ts.push({
                file: ss,
                errors: as.filter((function(ss) {
                  return ss
                }))
              })
            }
          })), (!Fs && fs.length > 1 || Fs && vs >= 1 && fs.length > vs) && (fs.forEach((function(ss) {
            Ts.push({
              file: ss,
              errors: [zs]
            })
          })), fs.splice(0)), Es({
            acceptedFiles: fs,
            fileRejections: Ts,
            type: "setFiles"
          }), Bs && Bs(fs, Ts, Qs), Ts.length > 0 && As && As(Ts, Qs), fs.length > 0 && Os && Os(fs, Qs)
        }), [Es, Fs, us, ls, Ks, vs, Bs, Os, As, Ls]),
        GQ = (0, Ts.useCallback)((function(ss) {
          ss.preventDefault(), ss.persist(), JQ(ss), FQ.current = [], Xs(ss) && Promise.resolve(Ds(ss)).then((function(Qs) {
            Ws(ss) && !ks || cQ(Qs, ss)
          })).catch((function(ss) {
            return AQ(ss)
          })), Es({
            type: "reset"
          })
        }), [Ds, cQ, AQ, ks]),
        jQ = (0, Ts.useCallback)((function() {
          if (KQ.current) {
            Es({
              type: "openDialog"
            }), ps();
            var ss = {
              multiple: Fs,
              types: Is
            };
            window.showOpenFilePicker(ss).then((function(ss) {
              return Ds(ss)
            })).then((function(ss) {
              cQ(ss, null), Es({
                type: "closeDialog"
              })
            })).catch((function(ss) {
              var Qs;
              (Qs = ss) instanceof DOMException && ("AbortError" === Qs.name || Qs.code === Qs.ABORT_ERR) ? (xs(ss), Es({
                type: "closeDialog"
              })) : ! function(ss) {
                return ss instanceof DOMException && ("SecurityError" === ss.name || ss.code === ss.SECURITY_ERR)
              }(ss) ? AQ(ss) : (KQ.current = !1, ms.current ? (ms.current.value = null, ms.current.click()) : AQ(new Error("Cannot open the file picker because the https://developer.mozilla.org/en-US/docs/Web/API/File_System_Access_API is not supported and no <input> was provided.")))
            }))
          } else ms.current && (Es({
            type: "openDialog"
          }), ps(), ms.current.value = null, ms.current.click())
        }), [Es, ps, xs, es, cQ, AQ, Is, Fs]),
        CQ = (0, Ts.useCallback)((function(ss) {
          qs.current && qs.current.isEqualNode(ss.target) && (" " !== ss.key && "Enter" !== ss.key && 32 !== ss.keyCode && 13 !== ss.keyCode || (ss.preventDefault(), jQ()))
        }), [qs, jQ]),
        kQ = (0, Ts.useCallback)((function() {
          Es({
            type: "focus"
          })
        }), []),
        hQ = (0, Ts.useCallback)((function() {
          Es({
            type: "blur"
          })
        }), []),
        ZQ = (0, Ts.useCallback)((function() {
          cs || (! function() {
            var ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window.navigator.userAgent;
            return function(ss) {
              return -1 !== ss.indexOf("MSIE") || -1 !== ss.indexOf("Trident/")
            }(ss) || function(ss) {
              return -1 !== ss.indexOf("Edge/")
            }(ss)
          }() ? jQ() : setTimeout(jQ, 0))
        }), [cs, jQ]),
        LQ = function(ss) {
          return ws ? null : ss
        },
        dQ = function(ss) {
          return Gs ? null : LQ(ss)
        },
        tQ = function(ss) {
          return Cs ? null : LQ(ss)
        },
        JQ = function(ss) {
          ks && ss.stopPropagation()
        },
        rQ = (0, Ts.useMemo)((function() {
          return function() {
            var ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
              Qs = ss.refKey,
              fs = void 0 === Qs ? "ref" : Qs,
              Ts = ss.role,
              Ds = ss.onKeyDown,
              Ks = ss.onFocus,
              ls = ss.onBlur,
              Fs = ss.onClick,
              vs = ss.onDragEnter,
              Us = ss.onDragOver,
              Hs = ss.onDragLeave,
              as = ss.onDrop,
              Bs = HQ(ss, fQ);
            return vQ(vQ(UQ({
              onKeyDown: dQ(Ps(Ds, CQ)),
              onFocus: dQ(Ps(Ks, kQ)),
              onBlur: dQ(Ps(ls, hQ)),
              onClick: LQ(Ps(Fs, ZQ)),
              onDragEnter: tQ(Ps(vs, eQ)),
              onDragOver: tQ(Ps(Us, nQ)),
              onDragLeave: tQ(Ps(Hs, NQ)),
              onDrop: tQ(Ps(as, GQ)),
              role: "string" === typeof Ts && "" !== Ts ? Ts : "presentation"
            }, fs, qs), ws || Gs ? {} : {
              tabIndex: 0
            }), Bs)
          }
        }), [qs, CQ, kQ, hQ, ZQ, eQ, nQ, NQ, GQ, Gs, Cs, ws]),
        uQ = (0, Ts.useCallback)((function(ss) {
          ss.stopPropagation()
        }), []),
        IQ = (0, Ts.useMemo)((function() {
          return function() {
            var ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
              Qs = ss.refKey,
              fs = void 0 === Qs ? "ref" : Qs,
              Ts = ss.onChange,
              ws = ss.onClick,
              Ds = HQ(ss, TQ);
            return vQ(vQ({}, UQ({
              accept: us,
              multiple: Fs,
              type: "file",
              style: {
                display: "none"
              },
              onChange: LQ(Ps(Ts, GQ)),
              onClick: LQ(Ps(ws, uQ)),
              tabIndex: -1
            }, fs, ms)), Ds)
          }
        }), [ms, fs, Fs, GQ, ws]);
      return vQ(vQ({}, Vs), {}, {
        Xx: sQ && !ws,
        getRootProps: rQ,
        getInputProps: IQ,
        rootRef: qs,
        inputRef: ms,
        open: LQ(jQ)
      })
    }

    function MQ(ss, Qs) {
      switch (Qs.type) {
        case "focus":
          return vQ(vQ({}, ss), {}, {
            Xx: !0
          });
        case "blur":
          return vQ(vQ({}, ss), {}, {
            Xx: !1
          });
        case "openDialog":
          return vQ(vQ({}, OQ), {}, {
            isFileDialogActive: !0
          });
        case "closeDialog":
          return vQ(vQ({}, ss), {}, {
            isFileDialogActive: !1
          });
        case "setDraggedFiles":
          return vQ(vQ({}, ss), {}, {
            isDragActive: Qs.isDragActive,
            isDragAccept: Qs.isDragAccept,
            isDragReject: Qs.isDragReject
          });
        case "setFiles":
          return vQ(vQ({}, ss), {}, {
            acceptedFiles: Qs.acceptedFiles,
            fileRejections: Qs.fileRejections
          });
        case "reset":
          return vQ({}, OQ);
        default:
          return ss
      }
    }

    function yQ() {}
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);