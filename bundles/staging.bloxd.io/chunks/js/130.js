export const id = 130;
export const ids = [130];
export const modules = {
  6859: (ss, Cs) => {
    Cs.d = function(ss, Cs) {
      if (ss && Cs) {
        var ts = Array.isArray(Cs) ? Cs : Cs.split(","),
          ks = ss.name || "",
          os = (ss.type || "").toLowerCase(),
          Es = os.replace(/\/.*$/, "");
        return ts.some((function(ss) {
          var Cs = ss.trim().toLowerCase();
          return "." === Cs.charAt(0) ? ks.toLowerCase().endsWith(Cs) : Cs.endsWith("/*") ? Es === Cs.replace(/\/.*$/, "") : os === Cs
        }))
      }
      return !0
    }
  },
  6828: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => HC
    });
    var ks = ts(49),
      os = ts(6835),
      Es = ts.n(os);

    function Ps(ss, Cs, ts, ks) {
      return new(ts || (ts = Promise))((function(os, Es) {
        function Ps(ss) {
          try {
            zs(ks.next(ss))
          } catch (Cs) {
            Es(Cs)
          }
        }

        function Os(ss) {
          try {
            zs(ks.throw(ss))
          } catch (Cs) {
            Es(Cs)
          }
        }

        function zs(ss) {
          var Cs;
          ss.done ? os(ss.value) : (Cs = ss.value, Cs instanceof ts ? Cs : new ts((function(ss) {
            ss(Cs)
          }))).then(Ps, Os)
        }
        zs((ks = ks.apply(ss, Cs || [])).next())
      }))
    }

    function Os(ss, Cs) {
      var ts, ks, os, Es, Ps = {
        label: 0,
        sent: function() {
          if (1 & os[0]) throw os[1];
          return os[1]
        },
        trys: [],
        ops: []
      };
      return Es = {
        next: Os(0),
        throw: Os(1),
        return: Os(2)
      }, "function" === typeof Symbol && (Es[Symbol.iterator] = function() {
        return this
      }), Es;

      function Os(Os) {
        return function(zs) {
          return function(Os) {
            if (ts) throw new TypeError("Generator is already executing.");
            for (; Es && (Es = 0, Os[0] && (Ps = 0)), Ps;) try {
              if (ts = 1, ks && (os = 2 & Os[0] ? ks.return : Os[0] ? ks.throw || ((os = ks.return) && os.call(ks), 0) : ks.next) && !(os = os.call(ks, Os[1])).done) return os;
              switch (ks = 0, os && (Os = [2 & Os[0], os.value]), Os[0]) {
                case 0:
                case 1:
                  os = Os;
                  break;
                case 4:
                  return Ps.label++, {
                    value: Os[1],
                    done: !1
                  };
                case 5:
                  Ps.label++, ks = Os[1], Os = [0];
                  continue;
                case 7:
                  Os = Ps.ops.pop(), Ps.trys.pop();
                  continue;
                default:
                  if (!(os = (os = Ps.trys).length > 0 && os[os.length - 1]) && (6 === Os[0] || 2 === Os[0])) {
                    Ps = 0;
                    continue
                  }
                  if (3 === Os[0] && (!os || Os[1] > os[0] && Os[1] < os[3])) {
                    Ps.label = Os[1];
                    break
                  }
                  if (6 === Os[0] && Ps.label < os[1]) {
                    Ps.label = os[1], os = Os;
                    break
                  }
                  if (os && Ps.label < os[2]) {
                    Ps.label = os[2], Ps.ops.push(Os);
                    break
                  }
                  os[2] && Ps.ops.pop(), Ps.trys.pop();
                  continue
              }
              Os = Cs.call(ss, Ps)
            } catch (zs) {
              Os = [6, zs], ks = 0
            } finally {
              ts = os = 0
            }
            if (5 & Os[0]) throw Os[1];
            return {
              value: Os[0] ? Os[1] : void 0,
              done: !0
            }
          }([Os, zs])
        }
      }
    }
    Object.create;

    function zs(ss, Cs) {
      var ts = "function" === typeof Symbol && ss[Symbol.iterator];
      if (!ts) return ss;
      var ks, os, Es = ts.call(ss),
        Ps = [];
      try {
        for (;
          (void 0 === Cs || Cs-- > 0) && !(ks = Es.next()).done;) Ps.push(ks.value)
      } catch (Os) {
        os = {
          error: Os
        }
      } finally {
        try {
          ks && !ks.done && (ts = Es.return) && ts.call(Es)
        } finally {
          if (os) throw os.error
        }
      }
      return Ps
    }

    function hs(ss, Cs, ts) {
      if (ts || 2 === arguments.length)
        for (var ks, os = 0, Es = Cs.length; os < Es; os++) !ks && os in Cs || (ks || (ks = Array.prototype.slice.call(Cs, 0, os)), ks[os] = Cs[os]);
      return ss.concat(ks || Array.prototype.slice.call(Cs))
    }
    Object.create;
    "function" === typeof SuppressedError && SuppressedError;
    var ps = new Map([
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
      ["zx", "application/vnd.ms-outlook"]
    ]);

    function xs(ss, Cs) {
      var ts = function(ss) {
        var Cs = ss.name;
        if (Cs && -1 !== Cs.lastIndexOf(".") && !ss.type) {
          var ts = Cs.split(".").pop().toLowerCase(),
            ks = ps.get(ts);
          ks && Object.defineProperty(ss, "type", {
            value: ks,
            writable: !1,
            configurable: !1,
            enumerable: !0
          })
        }
        return ss
      }(ss);
      if ("string" !== typeof ts.path) {
        var ks = ss.webkitRelativePath;
        Object.defineProperty(ts, "path", {
          value: "string" === typeof Cs ? Cs : "string" === typeof ks && ks.length > 0 ? ks : ss.name,
          writable: !1,
          configurable: !1,
          enumerable: !0
        })
      }
      return ts
    }
    var Ds = [".DS_Store", "Thumbs.db"];

    function qs(ss) {
      return "object" === typeof ss && null !== ss
    }

    function fs(ss) {
      return ws(ss.target.files).map((function(ss) {
        return xs(ss)
      }))
    }

    function Hs(ss) {
      return Ps(this, void 0, void 0, (function() {
        return Os(this, (function(Cs) {
          switch (Cs.label) {
            case 0:
              return [4, Promise.all(ss.map((function(ss) {
                return ss.getFile()
              })))];
            case 1:
              return [2, Cs.sent().map((function(ss) {
                return xs(ss)
              }))]
          }
        }))
      }))
    }

    function Ts(ss, Cs) {
      return Ps(this, void 0, void 0, (function() {
        var ts;
        return Os(this, (function(ks) {
          switch (ks.label) {
            case 0:
              return ss.items ? (ts = ws(ss.items).filter((function(ss) {
                return "file" === ss.kind
              })), "drop" !== Cs ? [2, ts] : [4, Promise.all(ts.map(Xs))]) : [3, 2];
            case 1:
              return [2, Ms(As(ks.sent()))];
            case 2:
              return [2, Ms(ws(ss.files).map((function(ss) {
                return xs(ss)
              })))]
          }
        }))
      }))
    }

    function Ms(ss) {
      return ss.filter((function(ss) {
        return -1 === Ds.indexOf(ss.name)
      }))
    }

    function ws(ss) {
      if (null === ss) return [];
      for (var Cs = [], ts = 0; ts < ss.length; ts++) {
        var ks = ss[ts];
        Cs.push(ks)
      }
      return Cs
    }

    function Xs(ss) {
      if ("function" !== typeof ss.webkitGetAsEntry) return Ss(ss);
      var Cs = ss.webkitGetAsEntry();
      return Cs && Cs.isDirectory ? ns(Cs) : Ss(ss)
    }

    function As(ss) {
      return ss.reduce((function(ss, Cs) {
        return hs(hs([], zs(ss), !1), zs(Array.isArray(Cs) ? As(Cs) : [Cs]), !1)
      }), [])
    }

    function Ss(ss) {
      var Cs = ss.getAsFile();
      if (!Cs) return Promise.reject("".concat(ss, " is not a File"));
      var ts = xs(Cs);
      return Promise.resolve(ts)
    }

    function us(ss) {
      return Ps(this, void 0, void 0, (function() {
        return Os(this, (function(Cs) {
          return [2, ss.isDirectory ? ns(ss) : vs(ss)]
        }))
      }))
    }

    function ns(ss) {
      var Cs = ss.createReader();
      return new Promise((function(ss, ts) {
        var ks = [];
        ! function os() {
          var Es = this;
          Cs.readEntries((function(Cs) {
            return Ps(Es, void 0, void 0, (function() {
              var Es, Ps, zs;
              return Os(this, (function(Os) {
                switch (Os.label) {
                  case 0:
                    if (Cs.length) return [3, 5];
                    Os.label = 1;
                  case 1:
                    return Os.trys.push([1, 3, , 4]), [4, Promise.all(ks)];
                  case 2:
                    return Es = Os.sent(), ss(Es), [3, 4];
                  case 3:
                    return Ps = Os.sent(), ts(Ps), [3, 4];
                  case 4:
                    return [3, 6];
                  case 5:
                    zs = Promise.all(Cs.map(us)), ks.push(zs), os(), Os.label = 6;
                  case 6:
                    return [2]
                }
              }))
            }))
          }), (function(ss) {
            ts(ss)
          }))
        }()
      }))
    }

    function vs(ss) {
      return Ps(this, void 0, void 0, (function() {
        return Os(this, (function(Cs) {
          return [2, new Promise((function(Cs, ts) {
            ss.file((function(ts) {
              var ks = xs(ts, ss.fullPath);
              Cs(ks)
            }), (function(ss) {
              ts(ss)
            }))
          }))]
        }))
      }))
    }
    var ls = ts(6859);

    function Vs(ss) {
      return function(ss) {
        if (Array.isArray(ss)) return cs(ss)
      }(ss) || function(ss) {
        if ("undefined" !== typeof Symbol && null != ss[Symbol.iterator] || null != ss["@@iterator"]) return Array.from(ss)
      }(ss) || bs(ss) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Gs(ss, Cs) {
      var ts = Object.keys(ss);
      if (Object.getOwnPropertySymbols) {
        var ks = Object.getOwnPropertySymbols(ss);
        Cs && (ks = ks.filter((function(Cs) {
          return Object.getOwnPropertyDescriptor(ss, Cs).enumerable
        }))), ts.push.apply(ts, ks)
      }
      return ts
    }

    function as(ss) {
      for (var Cs = 1; Cs < arguments.length; Cs++) {
        var ts = null != arguments[Cs] ? arguments[Cs] : {};
        Cs % 2 ? Gs(Object(ts), !0).forEach((function(Cs) {
          Fs(ss, Cs, ts[Cs])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ss, Object.getOwnPropertyDescriptors(ts)) : Gs(Object(ts)).forEach((function(Cs) {
          Object.defineProperty(ss, Cs, Object.getOwnPropertyDescriptor(ts, Cs))
        }))
      }
      return ss
    }

    function Fs(ss, Cs, ts) {
      return Cs in ss ? Object.defineProperty(ss, Cs, {
        value: ts,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ss[Cs] = ts, ss
    }

    function Bs(ss, Cs) {
      return function(ss) {
        if (Array.isArray(ss)) return ss
      }(ss) || function(ss, Cs) {
        var ts = null == ss ? null : "undefined" !== typeof Symbol && ss[Symbol.iterator] || ss["@@iterator"];
        if (null == ts) return;
        var ks, os, Es = [],
          Ps = !0,
          Os = !1;
        try {
          for (ts = ts.call(ss); !(Ps = (ks = ts.next()).done) && (Es.push(ks.value), !Cs || Es.length !== Cs); Ps = !0);
        } catch (zs) {
          Os = !0, os = zs
        } finally {
          try {
            Ps || null == ts.return || ts.return()
          } finally {
            if (Os) throw os
          }
        }
        return Es
      }(ss, Cs) || bs(ss, Cs) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function bs(ss, Cs) {
      if (ss) {
        if ("string" === typeof ss) return cs(ss, Cs);
        var ts = Object.prototype.toString.call(ss).slice(8, -1);
        return "Object" === ts && ss.constructor && (ts = ss.constructor.name), "Map" === ts || "Set" === ts ? Array.from(ss) : "Arguments" === ts || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(ts) ? cs(ss, Cs) : void 0
      }
    }

    function cs(ss, Cs) {
      (null == Cs || Cs > ss.length) && (Cs = ss.length);
      for (var ts = 0, ks = new Array(Cs); ts < Cs; ts++) ks[ts] = ss[ts];
      return ks
    }
    var Ks = "file-invalid-type",
      Rs = "file-too-large",
      Ls = "file-too-small",
      gs = "too-many-files",
      Us = function(ss) {
        ss = Array.isArray(ss) && 1 === ss.length ? ss[0] : ss;
        var Cs = Array.isArray(ss) ? "one of ".concat(ss.join(", ")) : ss;
        return {
          code: Ks,
          message: "File type must be ".concat(Cs)
        }
      },
      ys = function(ss) {
        return {
          code: Rs,
          message: "File is larger than ".concat(ss, " ").concat(1 === ss ? "byte" : "bytes")
        }
      },
      Ws = function(ss) {
        return {
          code: Ls,
          message: "File is smaller than ".concat(ss, " ").concat(1 === ss ? "byte" : "bytes")
        }
      },
      is = {
        code: gs,
        message: "Too many files"
      };

    function rs(ss, Cs) {
      var ts = "application/x-moz-file" === ss.type || (0, ls.d)(ss, Cs);
      return [ts, ts ? null : Us(Cs)]
    }

    function Zs(ss, Cs, ts) {
      if (Qs(ss.size))
        if (Qs(Cs) && Qs(ts)) {
          if (ss.size > ts) return [!1, ys(ts)];
          if (ss.size < Cs) return [!1, Ws(Cs)]
        } else {
          if (Qs(Cs) && ss.size < Cs) return [!1, Ws(Cs)];
          if (Qs(ts) && ss.size > ts) return [!1, ys(ts)]
        } return [!0, null]
    }

    function Qs(ss) {
      return void 0 !== ss && null !== ss
    }

    function Is(ss) {
      return "function" === typeof ss.isPropagationStopped ? ss.isPropagationStopped() : "undefined" !== typeof ss.cancelBubble && ss.cancelBubble
    }

    function Ys(ss) {
      return ss.dataTransfer ? Array.prototype.some.call(ss.dataTransfer.types, (function(ss) {
        return "Files" === ss || "application/x-moz-file" === ss
      })) : !!ss.target && !!ss.target.files
    }

    function ds(ss) {
      ss.preventDefault()
    }

    function es() {
      for (var ss = arguments.length, Cs = new Array(ss), ts = 0; ts < ss; ts++) Cs[ts] = arguments[ts];
      return function(ss) {
        for (var ts = arguments.length, ks = new Array(ts > 1 ? ts - 1 : 0), os = 1; os < ts; os++) ks[os - 1] = arguments[os];
        return Cs.some((function(Cs) {
          return !Is(ss) && Cs && Cs.apply(void 0, [ss].concat(ks)), Is(ss)
        }))
      }
    }

    function Ns(ss) {
      return "audio/*" === ss || "video/*" === ss || "image/*" === ss || "text/*" === ss || /\w+\/[-+.\w]+/g.test(ss)
    }

    function ms(ss) {
      return /^.*\.[\w]+$/.test(ss)
    }
    var sC = ["children"],
      CC = ["open"],
      tC = ["refKey", "role", "onKeyDown", "onFocus", "onBlur", "onClick", "onDragEnter", "onDragOver", "onDragLeave", "onDrop"],
      kC = ["refKey", "onChange", "onClick"];

    function oC(ss) {
      return function(ss) {
        if (Array.isArray(ss)) return OC(ss)
      }(ss) || function(ss) {
        if ("undefined" !== typeof Symbol && null != ss[Symbol.iterator] || null != ss["@@iterator"]) return Array.from(ss)
      }(ss) || PC(ss) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function EC(ss, Cs) {
      return function(ss) {
        if (Array.isArray(ss)) return ss
      }(ss) || function(ss, Cs) {
        var ts = null == ss ? null : "undefined" !== typeof Symbol && ss[Symbol.iterator] || ss["@@iterator"];
        if (null == ts) return;
        var ks, os, Es = [],
          Ps = !0,
          Os = !1;
        try {
          for (ts = ts.call(ss); !(Ps = (ks = ts.next()).done) && (Es.push(ks.value), !Cs || Es.length !== Cs); Ps = !0);
        } catch (zs) {
          Os = !0, os = zs
        } finally {
          try {
            Ps || null == ts.return || ts.return()
          } finally {
            if (Os) throw os
          }
        }
        return Es
      }(ss, Cs) || PC(ss, Cs) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function PC(ss, Cs) {
      if (ss) {
        if ("string" === typeof ss) return OC(ss, Cs);
        var ts = Object.prototype.toString.call(ss).slice(8, -1);
        return "Object" === ts && ss.constructor && (ts = ss.constructor.name), "Map" === ts || "Set" === ts ? Array.from(ss) : "Arguments" === ts || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(ts) ? OC(ss, Cs) : void 0
      }
    }

    function OC(ss, Cs) {
      (null == Cs || Cs > ss.length) && (Cs = ss.length);
      for (var ts = 0, ks = new Array(Cs); ts < Cs; ts++) ks[ts] = ss[ts];
      return ks
    }

    function zC(ss, Cs) {
      var ts = Object.keys(ss);
      if (Object.getOwnPropertySymbols) {
        var ks = Object.getOwnPropertySymbols(ss);
        Cs && (ks = ks.filter((function(Cs) {
          return Object.getOwnPropertyDescriptor(ss, Cs).enumerable
        }))), ts.push.apply(ts, ks)
      }
      return ts
    }

    function hC(ss) {
      for (var Cs = 1; Cs < arguments.length; Cs++) {
        var ts = null != arguments[Cs] ? arguments[Cs] : {};
        Cs % 2 ? zC(Object(ts), !0).forEach((function(Cs) {
          pC(ss, Cs, ts[Cs])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ss, Object.getOwnPropertyDescriptors(ts)) : zC(Object(ts)).forEach((function(Cs) {
          Object.defineProperty(ss, Cs, Object.getOwnPropertyDescriptor(ts, Cs))
        }))
      }
      return ss
    }

    function pC(ss, Cs, ts) {
      return Cs in ss ? Object.defineProperty(ss, Cs, {
        value: ts,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ss[Cs] = ts, ss
    }

    function xC(ss, Cs) {
      if (null == ss) return {};
      var ts, ks, os = function(ss, Cs) {
        if (null == ss) return {};
        var ts, ks, os = {},
          Es = Object.keys(ss);
        for (ks = 0; ks < Es.length; ks++) ts = Es[ks], Cs.indexOf(ts) >= 0 || (os[ts] = ss[ts]);
        return os
      }(ss, Cs);
      if (Object.getOwnPropertySymbols) {
        var Es = Object.getOwnPropertySymbols(ss);
        for (ks = 0; ks < Es.length; ks++) ts = Es[ks], Cs.indexOf(ts) >= 0 || Object.prototype.propertyIsEnumerable.call(ss, ts) && (os[ts] = ss[ts])
      }
      return os
    }
    var DC = (0, ks.forwardRef)((function(ss, Cs) {
      var ts = ss.children,
        os = HC(xC(ss, sC)),
        Es = os.open,
        Ps = xC(os, CC);
      return (0, ks.useImperativeHandle)(Cs, (function() {
        return {
          open: Es
        }
      }), [Es]), ks.createElement(ks.Fragment, null, ts(hC(hC({}, Ps), {}, {
        open: Es
      })))
    }));
    DC.displayName = "Dropzone";
    var qC = {
      disabled: !1,
      getFilesFromEvent: function(ss) {
        return Ps(this, void 0, void 0, (function() {
          return Os(this, (function(Cs) {
            return qs(ss) && qs(ss.dataTransfer) ? [2, Ts(ss.dataTransfer, ss.type)] : function(ss) {
              return qs(ss) && qs(ss.target)
            }(ss) ? [2, fs(ss)] : Array.isArray(ss) && ss.every((function(ss) {
              return "getFile" in ss && "function" === typeof ss.getFile
            })) ? [2, Hs(ss)] : [2, []]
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
    DC.defaultProps = qC, DC.propTypes = {
      children: Es().func,
      accept: Es().objectOf(Es().arrayOf(Es().string)),
      multiple: Es().bool,
      preventDropOnDocument: Es().bool,
      noClick: Es().bool,
      noKeyboard: Es().bool,
      noDrag: Es().bool,
      noDragEventsBubbling: Es().bool,
      minSize: Es().number,
      maxSize: Es().number,
      maxFiles: Es().number,
      disabled: Es().bool,
      getFilesFromEvent: Es().func,
      onFileDialogCancel: Es().func,
      onFileDialogOpen: Es().func,
      useFsAccessApi: Es().bool,
      autoFocus: Es().bool,
      onDragEnter: Es().func,
      onDragLeave: Es().func,
      onDragOver: Es().func,
      onDrop: Es().func,
      onDropAccepted: Es().func,
      onDropRejected: Es().func,
      onError: Es().func,
      validator: Es().func
    };
    var fC = {
      RJ: !1,
      isFileDialogActive: !1,
      isDragActive: !1,
      isDragAccept: !1,
      isDragReject: !1,
      acceptedFiles: [],
      fileRejections: []
    };

    function HC() {
      var ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        Cs = hC(hC({}, qC), ss),
        ts = Cs.accept,
        os = Cs.disabled,
        Es = Cs.getFilesFromEvent,
        Ps = Cs.maxSize,
        Os = Cs.minSize,
        zs = Cs.multiple,
        hs = Cs.maxFiles,
        ps = Cs.onDragEnter,
        xs = Cs.onDragLeave,
        Ds = Cs.onDragOver,
        qs = Cs.onDrop,
        fs = Cs.onDropAccepted,
        Hs = Cs.onDropRejected,
        Ts = Cs.onFileDialogCancel,
        Ms = Cs.onFileDialogOpen,
        ws = Cs.useFsAccessApi,
        Xs = Cs.autoFocus,
        As = Cs.preventDropOnDocument,
        Ss = Cs.noClick,
        us = Cs.noKeyboard,
        ns = Cs.noDrag,
        vs = Cs.noDragEventsBubbling,
        ls = Cs.onError,
        Gs = Cs.validator,
        bs = (0, ks.useMemo)((function() {
          return function(ss) {
            if (Qs(ss)) return Object.entries(ss).reduce((function(ss, Cs) {
              var ts = Bs(Cs, 2),
                ks = ts[0],
                os = ts[1];
              return [].concat(Vs(ss), [ks], Vs(os))
            }), []).filter((function(ss) {
              return Ns(ss) || ms(ss)
            })).join(",")
          }(ts)
        }), [ts]),
        cs = (0, ks.useMemo)((function() {
          return function(ss) {
            return Qs(ss) ? [{
              description: "Files",
              accept: Object.entries(ss).filter((function(ss) {
                var Cs = Bs(ss, 2),
                  ts = Cs[0],
                  ks = Cs[1],
                  os = !0;
                return Ns(ts) || (console.warn('Skipped "'.concat(ts, '" because it is not a valid MIME type. Check https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types/Common_types for a list of valid MIME types.')), os = !1), Array.isArray(ks) && ks.every(ms) || (console.warn('Skipped "'.concat(ts, '" because an invalid file extension was provided.')), os = !1), os
              })).reduce((function(ss, Cs) {
                var ts = Bs(Cs, 2),
                  ks = ts[0],
                  os = ts[1];
                return as(as({}, ss), {}, Fs({}, ks, os))
              }), {})
            }] : ss
          }(ts)
        }), [ts]),
        Ks = (0, ks.useMemo)((function() {
          return "function" === typeof Ms ? Ms : MC
        }), [Ms]),
        Rs = (0, ks.useMemo)((function() {
          return "function" === typeof Ts ? Ts : MC
        }), [Ts]),
        Ls = (0, ks.useRef)(null),
        gs = (0, ks.useRef)(null),
        Us = EC((0, ks.useReducer)(TC, fC), 2),
        ys = Us[0],
        Ws = Us[1],
        sC = ys.RJ,
        CC = ys.isFileDialogActive,
        PC = (0, ks.useRef)("undefined" !== typeof window && window.isSecureContext && ws && "showOpenFilePicker" in window),
        OC = function() {
          !PC.current && CC && setTimeout((function() {
            gs.current && (gs.current.files.length || (Ws({
              type: "closeDialog"
            }), Rs()))
          }), 300)
        };
      (0, ks.useEffect)((function() {
        return window.addEventListener("focus", OC, !1),
          function() {
            window.removeEventListener("focus", OC, !1)
          }
      }), [gs, CC, Rs, PC]);
      var zC = (0, ks.useRef)([]),
        DC = function(ss) {
          Ls.current && Ls.current.contains(ss.target) || (ss.preventDefault(), zC.current = [])
        };
      (0, ks.useEffect)((function() {
        return As && (document.addEventListener("dragover", ds, !1), document.addEventListener("drop", DC, !1)),
          function() {
            As && (document.removeEventListener("dragover", ds), document.removeEventListener("drop", DC))
          }
      }), [Ls, As]), (0, ks.useEffect)((function() {
        return !os && Xs && Ls.current && Ls.current.focus(),
          function() {}
      }), [Ls, Xs, os]);
      var HC = (0, ks.useCallback)((function(ss) {
          ls ? ls(ss) : console.error(ss)
        }), [ls]),
        wC = (0, ks.useCallback)((function(ss) {
          ss.preventDefault(), ss.persist(), bC(ss), zC.current = [].concat(oC(zC.current), [ss.target]), Ys(ss) && Promise.resolve(Es(ss)).then((function(Cs) {
            if (!Is(ss) || vs) {
              var ts = Cs.length,
                ks = ts > 0 && function(ss) {
                  var Cs = ss.files,
                    ts = ss.accept,
                    ks = ss.minSize,
                    os = ss.maxSize,
                    Es = ss.multiple,
                    Ps = ss.maxFiles,
                    Os = ss.validator;
                  return !(!Es && Cs.length > 1 || Es && Ps >= 1 && Cs.length > Ps) && Cs.every((function(ss) {
                    var Cs = Bs(rs(ss, ts), 1)[0],
                      Es = Bs(Zs(ss, ks, os), 1)[0],
                      Ps = Os ? Os(ss) : null;
                    return Cs && Es && !Ps
                  }))
                }({
                  files: Cs,
                  accept: bs,
                  minSize: Os,
                  maxSize: Ps,
                  multiple: zs,
                  maxFiles: hs,
                  validator: Gs
                });
              Ws({
                isDragAccept: ks,
                isDragReject: ts > 0 && !ks,
                isDragActive: !0,
                type: "setDraggedFiles"
              }), ps && ps(ss)
            }
          })).catch((function(ss) {
            return HC(ss)
          }))
        }), [Es, ps, HC, vs, bs, Os, Ps, zs, hs, Gs]),
        XC = (0, ks.useCallback)((function(ss) {
          ss.preventDefault(), ss.persist(), bC(ss);
          var Cs = Ys(ss);
          if (Cs && ss.dataTransfer) try {
            ss.dataTransfer.dropEffect = "copy"
          } catch (ts) {}
          return Cs && Ds && Ds(ss), !1
        }), [Ds, vs]),
        AC = (0, ks.useCallback)((function(ss) {
          ss.preventDefault(), ss.persist(), bC(ss);
          var Cs = zC.current.filter((function(ss) {
              return Ls.current && Ls.current.contains(ss)
            })),
            ts = Cs.indexOf(ss.target); - 1 !== ts && Cs.splice(ts, 1), zC.current = Cs, Cs.length > 0 || (Ws({
            type: "setDraggedFiles",
            isDragActive: !1,
            isDragAccept: !1,
            isDragReject: !1
          }), Ys(ss) && xs && xs(ss))
        }), [Ls, xs, vs]),
        SC = (0, ks.useCallback)((function(ss, Cs) {
          var ts = [],
            ks = [];
          ss.forEach((function(ss) {
            var Cs = EC(rs(ss, bs), 2),
              os = Cs[0],
              Es = Cs[1],
              zs = EC(Zs(ss, Os, Ps), 2),
              hs = zs[0],
              ps = zs[1],
              xs = Gs ? Gs(ss) : null;
            if (os && hs && !xs) ts.push(ss);
            else {
              var Ds = [Es, ps];
              xs && (Ds = Ds.concat(xs)), ks.push({
                file: ss,
                errors: Ds.filter((function(ss) {
                  return ss
                }))
              })
            }
          })), (!zs && ts.length > 1 || zs && hs >= 1 && ts.length > hs) && (ts.forEach((function(ss) {
            ks.push({
              file: ss,
              errors: [is]
            })
          })), ts.splice(0)), Ws({
            acceptedFiles: ts,
            fileRejections: ks,
            type: "setFiles"
          }), qs && qs(ts, ks, Cs), ks.length > 0 && Hs && Hs(ks, Cs), ts.length > 0 && fs && fs(ts, Cs)
        }), [Ws, zs, bs, Os, Ps, hs, qs, fs, Hs, Gs]),
        uC = (0, ks.useCallback)((function(ss) {
          ss.preventDefault(), ss.persist(), bC(ss), zC.current = [], Ys(ss) && Promise.resolve(Es(ss)).then((function(Cs) {
            Is(ss) && !vs || SC(Cs, ss)
          })).catch((function(ss) {
            return HC(ss)
          })), Ws({
            type: "reset"
          })
        }), [Es, SC, HC, vs]),
        nC = (0, ks.useCallback)((function() {
          if (PC.current) {
            Ws({
              type: "openDialog"
            }), Ks();
            var ss = {
              multiple: zs,
              types: cs
            };
            window.showOpenFilePicker(ss).then((function(ss) {
              return Es(ss)
            })).then((function(ss) {
              SC(ss, null), Ws({
                type: "closeDialog"
              })
            })).catch((function(ss) {
              var Cs;
              (Cs = ss) instanceof DOMException && ("AbortError" === Cs.name || Cs.code === Cs.ABORT_ERR) ? (Rs(ss), Ws({
                type: "closeDialog"
              })) : ! function(ss) {
                return ss instanceof DOMException && ("SecurityError" === ss.name || ss.code === ss.SECURITY_ERR)
              }(ss) ? HC(ss) : (PC.current = !1, gs.current ? (gs.current.value = null, gs.current.click()) : HC(new Error("Cannot open the file picker because the https://developer.mozilla.org/en-US/docs/Web/API/File_System_Access_API is not supported and no <input> was provided.")))
            }))
          } else gs.current && (Ws({
            type: "openDialog"
          }), Ks(), gs.current.value = null, gs.current.click())
        }), [Ws, Ks, Rs, ws, SC, HC, cs, zs]),
        vC = (0, ks.useCallback)((function(ss) {
          Ls.current && Ls.current.isEqualNode(ss.target) && (" " !== ss.key && "Enter" !== ss.key && 32 !== ss.keyCode && 13 !== ss.keyCode || (ss.preventDefault(), nC()))
        }), [Ls, nC]),
        lC = (0, ks.useCallback)((function() {
          Ws({
            type: "focus"
          })
        }), []),
        VC = (0, ks.useCallback)((function() {
          Ws({
            type: "blur"
          })
        }), []),
        GC = (0, ks.useCallback)((function() {
          Ss || (! function() {
            var ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window.navigator.userAgent;
            return function(ss) {
              return -1 !== ss.indexOf("MSIE") || -1 !== ss.indexOf("Trident/")
            }(ss) || function(ss) {
              return -1 !== ss.indexOf("Edge/")
            }(ss)
          }() ? nC() : setTimeout(nC, 0))
        }), [Ss, nC]),
        aC = function(ss) {
          return os ? null : ss
        },
        FC = function(ss) {
          return us ? null : aC(ss)
        },
        BC = function(ss) {
          return ns ? null : aC(ss)
        },
        bC = function(ss) {
          vs && ss.stopPropagation()
        },
        cC = (0, ks.useMemo)((function() {
          return function() {
            var ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
              Cs = ss.refKey,
              ts = void 0 === Cs ? "ref" : Cs,
              ks = ss.role,
              Es = ss.onKeyDown,
              Ps = ss.onFocus,
              Os = ss.onBlur,
              zs = ss.onClick,
              hs = ss.onDragEnter,
              ps = ss.onDragOver,
              xs = ss.onDragLeave,
              Ds = ss.onDrop,
              qs = xC(ss, tC);
            return hC(hC(pC({
              onKeyDown: FC(es(Es, vC)),
              onFocus: FC(es(Ps, lC)),
              onBlur: FC(es(Os, VC)),
              onClick: aC(es(zs, GC)),
              onDragEnter: BC(es(hs, wC)),
              onDragOver: BC(es(ps, XC)),
              onDragLeave: BC(es(xs, AC)),
              onDrop: BC(es(Ds, uC)),
              role: "string" === typeof ks && "" !== ks ? ks : "presentation"
            }, ts, Ls), os || us ? {} : {
              tabIndex: 0
            }), qs)
          }
        }), [Ls, vC, lC, VC, GC, wC, XC, AC, uC, us, ns, os]),
        KC = (0, ks.useCallback)((function(ss) {
          ss.stopPropagation()
        }), []),
        RC = (0, ks.useMemo)((function() {
          return function() {
            var ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
              Cs = ss.refKey,
              ts = void 0 === Cs ? "ref" : Cs,
              ks = ss.onChange,
              os = ss.onClick,
              Es = xC(ss, kC);
            return hC(hC({}, pC({
              accept: bs,
              multiple: zs,
              type: "file",
              style: {
                display: "none"
              },
              onChange: aC(es(ks, uC)),
              onClick: aC(es(os, KC)),
              tabIndex: -1
            }, ts, gs)), Es)
          }
        }), [gs, ts, zs, uC, os]);
      return hC(hC({}, ys), {}, {
        RJ: sC && !os,
        getRootProps: cC,
        getInputProps: RC,
        rootRef: Ls,
        inputRef: gs,
        open: aC(nC)
      })
    }

    function TC(ss, Cs) {
      switch (Cs.type) {
        case "focus":
          return hC(hC({}, ss), {}, {
            RJ: !0
          });
        case "blur":
          return hC(hC({}, ss), {}, {
            RJ: !1
          });
        case "openDialog":
          return hC(hC({}, fC), {}, {
            isFileDialogActive: !0
          });
        case "closeDialog":
          return hC(hC({}, ss), {}, {
            isFileDialogActive: !1
          });
        case "setDraggedFiles":
          return hC(hC({}, ss), {}, {
            isDragActive: Cs.isDragActive,
            isDragAccept: Cs.isDragAccept,
            isDragReject: Cs.isDragReject
          });
        case "setFiles":
          return hC(hC({}, ss), {}, {
            acceptedFiles: Cs.acceptedFiles,
            fileRejections: Cs.fileRejections
          });
        case "reset":
          return hC({}, fC);
        default:
          return ss
      }
    }

    function MC() {}
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);