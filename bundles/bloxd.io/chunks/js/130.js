export const id = 130;
export const ids = [130];
export const modules = {
  6688: (ss, Ms) => {
    Ms.b = function(ss, Ms) {
      if (ss && Ms) {
        var qs = Array.isArray(Ms) ? Ms : Ms.split(","),
          Ps = ss.name || "",
          as = (ss.type || "").toLowerCase(),
          Ys = as.replace(/\/.*$/, "");
        return qs.some((function(ss) {
          var Ms = ss.trim().toLowerCase();
          return "." === Ms.charAt(0) ? Ps.toLowerCase().endsWith(Ms) : Ms.endsWith("/*") ? Ys === Ms.replace(/\/.*$/, "") : as === Ms
        }))
      }
      return !0
    }
  },
  6668: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => OM
    });
    var Ps = qs(60),
      as = qs(6673),
      Ys = qs.n(as);

    function bs(ss, Ms, qs, Ps) {
      return new(qs || (qs = Promise))((function(as, Ys) {
        function bs(ss) {
          try {
            vs(Ps.next(ss))
          } catch (Ms) {
            Ys(Ms)
          }
        }

        function gs(ss) {
          try {
            vs(Ps.throw(ss))
          } catch (Ms) {
            Ys(Ms)
          }
        }

        function vs(ss) {
          var Ms;
          ss.done ? as(ss.value) : (Ms = ss.value, Ms instanceof qs ? Ms : new qs((function(ss) {
            ss(Ms)
          }))).then(bs, gs)
        }
        vs((Ps = Ps.apply(ss, Ms || [])).next())
      }))
    }

    function gs(ss, Ms) {
      var qs, Ps, as, Ys, bs = {
        label: 0,
        sent: function() {
          if (1 & as[0]) throw as[1];
          return as[1]
        },
        trys: [],
        ops: []
      };
      return Ys = {
        next: gs(0),
        throw: gs(1),
        return: gs(2)
      }, "function" === typeof Symbol && (Ys[Symbol.iterator] = function() {
        return this
      }), Ys;

      function gs(gs) {
        return function(vs) {
          return function(gs) {
            if (qs) throw new TypeError("Generator is already executing.");
            for (; Ys && (Ys = 0, gs[0] && (bs = 0)), bs;) try {
              if (qs = 1, Ps && (as = 2 & gs[0] ? Ps.return : gs[0] ? Ps.throw || ((as = Ps.return) && as.call(Ps), 0) : Ps.next) && !(as = as.call(Ps, gs[1])).done) return as;
              switch (Ps = 0, as && (gs = [2 & gs[0], as.value]), gs[0]) {
                case 0:
                case 1:
                  as = gs;
                  break;
                case 4:
                  return bs.label++, {
                    value: gs[1],
                    done: !1
                  };
                case 5:
                  bs.label++, Ps = gs[1], gs = [0];
                  continue;
                case 7:
                  gs = bs.ops.pop(), bs.trys.pop();
                  continue;
                default:
                  if (!(as = (as = bs.trys).length > 0 && as[as.length - 1]) && (6 === gs[0] || 2 === gs[0])) {
                    bs = 0;
                    continue
                  }
                  if (3 === gs[0] && (!as || gs[1] > as[0] && gs[1] < as[3])) {
                    bs.label = gs[1];
                    break
                  }
                  if (6 === gs[0] && bs.label < as[1]) {
                    bs.label = as[1], as = gs;
                    break
                  }
                  if (as && bs.label < as[2]) {
                    bs.label = as[2], bs.ops.push(gs);
                    break
                  }
                  as[2] && bs.ops.pop(), bs.trys.pop();
                  continue
              }
              gs = Ms.call(ss, bs)
            } catch (vs) {
              gs = [6, vs], Ps = 0
            } finally {
              qs = as = 0
            }
            if (5 & gs[0]) throw gs[1];
            return {
              value: gs[0] ? gs[1] : void 0,
              done: !0
            }
          }([gs, vs])
        }
      }
    }
    Object.create;

    function vs(ss, Ms) {
      var qs = "function" === typeof Symbol && ss[Symbol.iterator];
      if (!qs) return ss;
      var Ps, as, Ys = qs.call(ss),
        bs = [];
      try {
        for (;
          (void 0 === Ms || Ms-- > 0) && !(Ps = Ys.next()).done;) bs.push(Ps.value)
      } catch (gs) {
        as = {
          error: gs
        }
      } finally {
        try {
          Ps && !Ps.done && (qs = Ys.return) && qs.call(Ys)
        } finally {
          if (as) throw as.error
        }
      }
      return bs
    }

    function Fs(ss, Ms, qs) {
      if (qs || 2 === arguments.length)
        for (var Ps, as = 0, Ys = Ms.length; as < Ys; as++) !Ps && as in Ms || (Ps || (Ps = Array.prototype.slice.call(Ms, 0, as)), Ps[as] = Ms[as]);
      return ss.concat(Ps || Array.prototype.slice.call(Ms))
    }
    Object.create;
    "function" === typeof SuppressedError && SuppressedError;
    var zs = new Map([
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
      ["pz", "application/vnd.ms-outlook"]
    ]);

    function Xs(ss, Ms) {
      var qs = function(ss) {
        var Ms = ss.name;
        if (Ms && -1 !== Ms.lastIndexOf(".") && !ss.type) {
          var qs = Ms.split(".").pop().toLowerCase(),
            Ps = zs.get(qs);
          Ps && Object.defineProperty(ss, "type", {
            value: Ps,
            writable: !1,
            configurable: !1,
            enumerable: !0
          })
        }
        return ss
      }(ss);
      if ("string" !== typeof qs.path) {
        var Ps = ss.webkitRelativePath;
        Object.defineProperty(qs, "path", {
          value: "string" === typeof Ms ? Ms : "string" === typeof Ps && Ps.length > 0 ? Ps : ss.name,
          writable: !1,
          configurable: !1,
          enumerable: !0
        })
      }
      return qs
    }
    var ds = [".DS_Store", "Thumbs.db"];

    function os(ss) {
      return "object" === typeof ss && null !== ss
    }

    function Bs(ss) {
      return ts(ss.target.files).map((function(ss) {
        return Xs(ss)
      }))
    }

    function Os(ss) {
      return bs(this, void 0, void 0, (function() {
        return gs(this, (function(Ms) {
          switch (Ms.label) {
            case 0:
              return [4, Promise.all(ss.map((function(ss) {
                return ss.getFile()
              })))];
            case 1:
              return [2, Ms.sent().map((function(ss) {
                return Xs(ss)
              }))]
          }
        }))
      }))
    }

    function is(ss, Ms) {
      return bs(this, void 0, void 0, (function() {
        var qs;
        return gs(this, (function(Ps) {
          switch (Ps.label) {
            case 0:
              return ss.items ? (qs = ts(ss.items).filter((function(ss) {
                return "file" === ss.kind
              })), "drop" !== Ms ? [2, qs] : [4, Promise.all(qs.map(Gs))]) : [3, 2];
            case 1:
              return [2, Ds(Zs(Ps.sent()))];
            case 2:
              return [2, Ds(ts(ss.files).map((function(ss) {
                return Xs(ss)
              })))]
          }
        }))
      }))
    }

    function Ds(ss) {
      return ss.filter((function(ss) {
        return -1 === ds.indexOf(ss.name)
      }))
    }

    function ts(ss) {
      if (null === ss) return [];
      for (var Ms = [], qs = 0; qs < ss.length; qs++) {
        var Ps = ss[qs];
        Ms.push(Ps)
      }
      return Ms
    }

    function Gs(ss) {
      if ("function" !== typeof ss.webkitGetAsEntry) return Us(ss);
      var Ms = ss.webkitGetAsEntry();
      return Ms && Ms.isDirectory ? Ws(Ms) : Us(ss)
    }

    function Zs(ss) {
      return ss.reduce((function(ss, Ms) {
        return Fs(Fs([], vs(ss), !1), vs(Array.isArray(Ms) ? Zs(Ms) : [Ms]), !1)
      }), [])
    }

    function Us(ss) {
      var Ms = ss.getAsFile();
      if (!Ms) return Promise.reject("".concat(ss, " is not a File"));
      var qs = Xs(Ms);
      return Promise.resolve(qs)
    }

    function Qs(ss) {
      return bs(this, void 0, void 0, (function() {
        return gs(this, (function(Ms) {
          return [2, ss.isDirectory ? Ws(ss) : Es(ss)]
        }))
      }))
    }

    function Ws(ss) {
      var Ms = ss.createReader();
      return new Promise((function(ss, qs) {
        var Ps = [];
        ! function as() {
          var Ys = this;
          Ms.readEntries((function(Ms) {
            return bs(Ys, void 0, void 0, (function() {
              var Ys, bs, vs;
              return gs(this, (function(gs) {
                switch (gs.label) {
                  case 0:
                    if (Ms.length) return [3, 5];
                    gs.label = 1;
                  case 1:
                    return gs.trys.push([1, 3, , 4]), [4, Promise.all(Ps)];
                  case 2:
                    return Ys = gs.sent(), ss(Ys), [3, 4];
                  case 3:
                    return bs = gs.sent(), qs(bs), [3, 4];
                  case 4:
                    return [3, 6];
                  case 5:
                    vs = Promise.all(Ms.map(Qs)), Ps.push(vs), as(), gs.label = 6;
                  case 6:
                    return [2]
                }
              }))
            }))
          }), (function(ss) {
            qs(ss)
          }))
        }()
      }))
    }

    function Es(ss) {
      return bs(this, void 0, void 0, (function() {
        return gs(this, (function(Ms) {
          return [2, new Promise((function(Ms, qs) {
            ss.file((function(qs) {
              var Ps = Xs(qs, ss.fullPath);
              Ms(Ps)
            }), (function(ss) {
              qs(ss)
            }))
          }))]
        }))
      }))
    }
    var cs = qs(6688);

    function Ss(ss) {
      return function(ss) {
        if (Array.isArray(ss)) return ks(ss)
      }(ss) || function(ss) {
        if ("undefined" !== typeof Symbol && null != ss[Symbol.iterator] || null != ss["@@iterator"]) return Array.from(ss)
      }(ss) || Is(ss) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function ps(ss, Ms) {
      var qs = Object.keys(ss);
      if (Object.getOwnPropertySymbols) {
        var Ps = Object.getOwnPropertySymbols(ss);
        Ms && (Ps = Ps.filter((function(Ms) {
          return Object.getOwnPropertyDescriptor(ss, Ms).enumerable
        }))), qs.push.apply(qs, Ps)
      }
      return qs
    }

    function Hs(ss) {
      for (var Ms = 1; Ms < arguments.length; Ms++) {
        var qs = null != arguments[Ms] ? arguments[Ms] : {};
        Ms % 2 ? ps(Object(qs), !0).forEach((function(Ms) {
          Ks(ss, Ms, qs[Ms])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ss, Object.getOwnPropertyDescriptors(qs)) : ps(Object(qs)).forEach((function(Ms) {
          Object.defineProperty(ss, Ms, Object.getOwnPropertyDescriptor(qs, Ms))
        }))
      }
      return ss
    }

    function Ks(ss, Ms, qs) {
      return Ms in ss ? Object.defineProperty(ss, Ms, {
        value: qs,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ss[Ms] = qs, ss
    }

    function ns(ss, Ms) {
      return function(ss) {
        if (Array.isArray(ss)) return ss
      }(ss) || function(ss, Ms) {
        var qs = null == ss ? null : "undefined" !== typeof Symbol && ss[Symbol.iterator] || ss["@@iterator"];
        if (null == qs) return;
        var Ps, as, Ys = [],
          bs = !0,
          gs = !1;
        try {
          for (qs = qs.call(ss); !(bs = (Ps = qs.next()).done) && (Ys.push(Ps.value), !Ms || Ys.length !== Ms); bs = !0);
        } catch (vs) {
          gs = !0, as = vs
        } finally {
          try {
            bs || null == qs.return || qs.return()
          } finally {
            if (gs) throw as
          }
        }
        return Ys
      }(ss, Ms) || Is(ss, Ms) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Is(ss, Ms) {
      if (ss) {
        if ("string" === typeof ss) return ks(ss, Ms);
        var qs = Object.prototype.toString.call(ss).slice(8, -1);
        return "Object" === qs && ss.constructor && (qs = ss.constructor.name), "Map" === qs || "Set" === qs ? Array.from(ss) : "Arguments" === qs || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(qs) ? ks(ss, Ms) : void 0
      }
    }

    function ks(ss, Ms) {
      (null == Ms || Ms > ss.length) && (Ms = ss.length);
      for (var qs = 0, Ps = new Array(Ms); qs < Ms; qs++) Ps[qs] = ss[qs];
      return Ps
    }
    var xs = "file-invalid-type",
      Ls = "file-too-large",
      Ts = "file-too-small",
      ls = "too-many-files",
      As = function(ss) {
        ss = Array.isArray(ss) && 1 === ss.length ? ss[0] : ss;
        var Ms = Array.isArray(ss) ? "one of ".concat(ss.join(", ")) : ss;
        return {
          code: xs,
          message: "File type must be ".concat(Ms)
        }
      },
      fs = function(ss) {
        return {
          code: Ls,
          message: "File is larger than ".concat(ss, " ").concat(1 === ss ? "byte" : "bytes")
        }
      },
      Rs = function(ss) {
        return {
          code: Ts,
          message: "File is smaller than ".concat(ss, " ").concat(1 === ss ? "byte" : "bytes")
        }
      },
      ys = {
        code: ls,
        message: "Too many files"
      };

    function Cs(ss, Ms) {
      var qs = "application/x-moz-file" === ss.type || (0, cs.b)(ss, Ms);
      return [qs, qs ? null : As(Ms)]
    }

    function es(ss, Ms, qs) {
      if (hs(ss.size))
        if (hs(Ms) && hs(qs)) {
          if (ss.size > qs) return [!1, fs(qs)];
          if (ss.size < Ms) return [!1, Rs(Ms)]
        } else {
          if (hs(Ms) && ss.size < Ms) return [!1, Rs(Ms)];
          if (hs(qs) && ss.size > qs) return [!1, fs(qs)]
        } return [!0, null]
    }

    function hs(ss) {
      return void 0 !== ss && null !== ss
    }

    function Ns(ss) {
      return "function" === typeof ss.isPropagationStopped ? ss.isPropagationStopped() : "undefined" !== typeof ss.cancelBubble && ss.cancelBubble
    }

    function us(ss) {
      return ss.dataTransfer ? Array.prototype.some.call(ss.dataTransfer.types, (function(ss) {
        return "Files" === ss || "application/x-moz-file" === ss
      })) : !!ss.target && !!ss.target.files
    }

    function Vs(ss) {
      ss.preventDefault()
    }

    function ws() {
      for (var ss = arguments.length, Ms = new Array(ss), qs = 0; qs < ss; qs++) Ms[qs] = arguments[qs];
      return function(ss) {
        for (var qs = arguments.length, Ps = new Array(qs > 1 ? qs - 1 : 0), as = 1; as < qs; as++) Ps[as - 1] = arguments[as];
        return Ms.some((function(Ms) {
          return !Ns(ss) && Ms && Ms.apply(void 0, [ss].concat(Ps)), Ns(ss)
        }))
      }
    }

    function rs(ss) {
      return "audio/*" === ss || "video/*" === ss || "image/*" === ss || "text/*" === ss || /\w+\/[-+.\w]+/g.test(ss)
    }

    function ms(ss) {
      return /^.*\.[\w]+$/.test(ss)
    }
    var sM = ["children"],
      MM = ["open"],
      qM = ["refKey", "role", "onKeyDown", "onFocus", "onBlur", "onClick", "onDragEnter", "onDragOver", "onDragLeave", "onDrop"],
      PM = ["refKey", "onChange", "onClick"];

    function aM(ss) {
      return function(ss) {
        if (Array.isArray(ss)) return gM(ss)
      }(ss) || function(ss) {
        if ("undefined" !== typeof Symbol && null != ss[Symbol.iterator] || null != ss["@@iterator"]) return Array.from(ss)
      }(ss) || bM(ss) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function YM(ss, Ms) {
      return function(ss) {
        if (Array.isArray(ss)) return ss
      }(ss) || function(ss, Ms) {
        var qs = null == ss ? null : "undefined" !== typeof Symbol && ss[Symbol.iterator] || ss["@@iterator"];
        if (null == qs) return;
        var Ps, as, Ys = [],
          bs = !0,
          gs = !1;
        try {
          for (qs = qs.call(ss); !(bs = (Ps = qs.next()).done) && (Ys.push(Ps.value), !Ms || Ys.length !== Ms); bs = !0);
        } catch (vs) {
          gs = !0, as = vs
        } finally {
          try {
            bs || null == qs.return || qs.return()
          } finally {
            if (gs) throw as
          }
        }
        return Ys
      }(ss, Ms) || bM(ss, Ms) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function bM(ss, Ms) {
      if (ss) {
        if ("string" === typeof ss) return gM(ss, Ms);
        var qs = Object.prototype.toString.call(ss).slice(8, -1);
        return "Object" === qs && ss.constructor && (qs = ss.constructor.name), "Map" === qs || "Set" === qs ? Array.from(ss) : "Arguments" === qs || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(qs) ? gM(ss, Ms) : void 0
      }
    }

    function gM(ss, Ms) {
      (null == Ms || Ms > ss.length) && (Ms = ss.length);
      for (var qs = 0, Ps = new Array(Ms); qs < Ms; qs++) Ps[qs] = ss[qs];
      return Ps
    }

    function vM(ss, Ms) {
      var qs = Object.keys(ss);
      if (Object.getOwnPropertySymbols) {
        var Ps = Object.getOwnPropertySymbols(ss);
        Ms && (Ps = Ps.filter((function(Ms) {
          return Object.getOwnPropertyDescriptor(ss, Ms).enumerable
        }))), qs.push.apply(qs, Ps)
      }
      return qs
    }

    function FM(ss) {
      for (var Ms = 1; Ms < arguments.length; Ms++) {
        var qs = null != arguments[Ms] ? arguments[Ms] : {};
        Ms % 2 ? vM(Object(qs), !0).forEach((function(Ms) {
          zM(ss, Ms, qs[Ms])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ss, Object.getOwnPropertyDescriptors(qs)) : vM(Object(qs)).forEach((function(Ms) {
          Object.defineProperty(ss, Ms, Object.getOwnPropertyDescriptor(qs, Ms))
        }))
      }
      return ss
    }

    function zM(ss, Ms, qs) {
      return Ms in ss ? Object.defineProperty(ss, Ms, {
        value: qs,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ss[Ms] = qs, ss
    }

    function XM(ss, Ms) {
      if (null == ss) return {};
      var qs, Ps, as = function(ss, Ms) {
        if (null == ss) return {};
        var qs, Ps, as = {},
          Ys = Object.keys(ss);
        for (Ps = 0; Ps < Ys.length; Ps++) qs = Ys[Ps], Ms.indexOf(qs) >= 0 || (as[qs] = ss[qs]);
        return as
      }(ss, Ms);
      if (Object.getOwnPropertySymbols) {
        var Ys = Object.getOwnPropertySymbols(ss);
        for (Ps = 0; Ps < Ys.length; Ps++) qs = Ys[Ps], Ms.indexOf(qs) >= 0 || Object.prototype.propertyIsEnumerable.call(ss, qs) && (as[qs] = ss[qs])
      }
      return as
    }
    var dM = (0, Ps.forwardRef)((function(ss, Ms) {
      var qs = ss.children,
        as = OM(XM(ss, sM)),
        Ys = as.open,
        bs = XM(as, MM);
      return (0, Ps.useImperativeHandle)(Ms, (function() {
        return {
          open: Ys
        }
      }), [Ys]), Ps.createElement(Ps.Fragment, null, qs(FM(FM({}, bs), {}, {
        open: Ys
      })))
    }));
    dM.displayName = "Dropzone";
    var oM = {
      disabled: !1,
      getFilesFromEvent: function(ss) {
        return bs(this, void 0, void 0, (function() {
          return gs(this, (function(Ms) {
            return os(ss) && os(ss.dataTransfer) ? [2, is(ss.dataTransfer, ss.type)] : function(ss) {
              return os(ss) && os(ss.target)
            }(ss) ? [2, Bs(ss)] : Array.isArray(ss) && ss.every((function(ss) {
              return "getFile" in ss && "function" === typeof ss.getFile
            })) ? [2, Os(ss)] : [2, []]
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
    dM.defaultProps = oM, dM.propTypes = {
      children: Ys().func,
      accept: Ys().objectOf(Ys().arrayOf(Ys().string)),
      multiple: Ys().bool,
      preventDropOnDocument: Ys().bool,
      noClick: Ys().bool,
      noKeyboard: Ys().bool,
      noDrag: Ys().bool,
      noDragEventsBubbling: Ys().bool,
      minSize: Ys().number,
      maxSize: Ys().number,
      maxFiles: Ys().number,
      disabled: Ys().bool,
      getFilesFromEvent: Ys().func,
      onFileDialogCancel: Ys().func,
      onFileDialogOpen: Ys().func,
      useFsAccessApi: Ys().bool,
      autoFocus: Ys().bool,
      onDragEnter: Ys().func,
      onDragLeave: Ys().func,
      onDragOver: Ys().func,
      onDrop: Ys().func,
      onDropAccepted: Ys().func,
      onDropRejected: Ys().func,
      onError: Ys().func,
      validator: Ys().func
    };
    var BM = {
      Wy: !1,
      isFileDialogActive: !1,
      isDragActive: !1,
      isDragAccept: !1,
      isDragReject: !1,
      acceptedFiles: [],
      fileRejections: []
    };

    function OM() {
      var ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        Ms = FM(FM({}, oM), ss),
        qs = Ms.accept,
        as = Ms.disabled,
        Ys = Ms.getFilesFromEvent,
        bs = Ms.maxSize,
        gs = Ms.minSize,
        vs = Ms.multiple,
        Fs = Ms.maxFiles,
        zs = Ms.onDragEnter,
        Xs = Ms.onDragLeave,
        ds = Ms.onDragOver,
        os = Ms.onDrop,
        Bs = Ms.onDropAccepted,
        Os = Ms.onDropRejected,
        is = Ms.onFileDialogCancel,
        Ds = Ms.onFileDialogOpen,
        ts = Ms.useFsAccessApi,
        Gs = Ms.autoFocus,
        Zs = Ms.preventDropOnDocument,
        Us = Ms.noClick,
        Qs = Ms.noKeyboard,
        Ws = Ms.noDrag,
        Es = Ms.noDragEventsBubbling,
        cs = Ms.onError,
        ps = Ms.validator,
        Is = (0, Ps.useMemo)((function() {
          return function(ss) {
            if (hs(ss)) return Object.entries(ss).reduce((function(ss, Ms) {
              var qs = ns(Ms, 2),
                Ps = qs[0],
                as = qs[1];
              return [].concat(Ss(ss), [Ps], Ss(as))
            }), []).filter((function(ss) {
              return rs(ss) || ms(ss)
            })).join(",")
          }(qs)
        }), [qs]),
        ks = (0, Ps.useMemo)((function() {
          return function(ss) {
            return hs(ss) ? [{
              description: "Files",
              accept: Object.entries(ss).filter((function(ss) {
                var Ms = ns(ss, 2),
                  qs = Ms[0],
                  Ps = Ms[1],
                  as = !0;
                return rs(qs) || (console.warn('Skipped "'.concat(qs, '" because it is not a valid MIME type. Check https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types/Common_types for a list of valid MIME types.')), as = !1), Array.isArray(Ps) && Ps.every(ms) || (console.warn('Skipped "'.concat(qs, '" because an invalid file extension was provided.')), as = !1), as
              })).reduce((function(ss, Ms) {
                var qs = ns(Ms, 2),
                  Ps = qs[0],
                  as = qs[1];
                return Hs(Hs({}, ss), {}, Ks({}, Ps, as))
              }), {})
            }] : ss
          }(qs)
        }), [qs]),
        xs = (0, Ps.useMemo)((function() {
          return "function" === typeof Ds ? Ds : iM
        }), [Ds]),
        Ls = (0, Ps.useMemo)((function() {
          return "function" === typeof is ? is : iM
        }), [is]),
        Ts = (0, Ps.useRef)(null),
        ls = (0, Ps.useRef)(null),
        As = YM((0, Ps.useReducer)(JM, BM), 2),
        fs = As[0],
        Rs = As[1],
        sM = fs.Wy,
        MM = fs.isFileDialogActive,
        bM = (0, Ps.useRef)("undefined" !== typeof window && window.isSecureContext && ts && "showOpenFilePicker" in window),
        gM = function() {
          !bM.current && MM && setTimeout((function() {
            ls.current && (ls.current.files.length || (Rs({
              type: "closeDialog"
            }), Ls()))
          }), 300)
        };
      (0, Ps.useEffect)((function() {
        return window.addEventListener("focus", gM, !1),
          function() {
            window.removeEventListener("focus", gM, !1)
          }
      }), [ls, MM, Ls, bM]);
      var vM = (0, Ps.useRef)([]),
        dM = function(ss) {
          Ts.current && Ts.current.contains(ss.target) || (ss.preventDefault(), vM.current = [])
        };
      (0, Ps.useEffect)((function() {
        return Zs && (document.addEventListener("dragover", Vs, !1), document.addEventListener("drop", dM, !1)),
          function() {
            Zs && (document.removeEventListener("dragover", Vs), document.removeEventListener("drop", dM))
          }
      }), [Ts, Zs]), (0, Ps.useEffect)((function() {
        return !as && Gs && Ts.current && Ts.current.focus(),
          function() {}
      }), [Ts, Gs, as]);
      var OM = (0, Ps.useCallback)((function(ss) {
          cs ? cs(ss) : console.error(ss)
        }), [cs]),
        DM = (0, Ps.useCallback)((function(ss) {
          ss.preventDefault(), ss.persist(), nM(ss), vM.current = [].concat(aM(vM.current), [ss.target]), us(ss) && Promise.resolve(Ys(ss)).then((function(Ms) {
            if (!Ns(ss) || Es) {
              var qs = Ms.length,
                Ps = qs > 0 && function(ss) {
                  var Ms = ss.files,
                    qs = ss.accept,
                    Ps = ss.minSize,
                    as = ss.maxSize,
                    Ys = ss.multiple,
                    bs = ss.maxFiles,
                    gs = ss.validator;
                  return !(!Ys && Ms.length > 1 || Ys && bs >= 1 && Ms.length > bs) && Ms.every((function(ss) {
                    var Ms = ns(Cs(ss, qs), 1)[0],
                      Ys = ns(es(ss, Ps, as), 1)[0],
                      bs = gs ? gs(ss) : null;
                    return Ms && Ys && !bs
                  }))
                }({
                  files: Ms,
                  accept: Is,
                  minSize: gs,
                  maxSize: bs,
                  multiple: vs,
                  maxFiles: Fs,
                  validator: ps
                });
              Rs({
                isDragAccept: Ps,
                isDragReject: qs > 0 && !Ps,
                isDragActive: !0,
                type: "setDraggedFiles"
              }), zs && zs(ss)
            }
          })).catch((function(ss) {
            return OM(ss)
          }))
        }), [Ys, zs, OM, Es, Is, gs, bs, vs, Fs, ps]),
        tM = (0, Ps.useCallback)((function(ss) {
          ss.preventDefault(), ss.persist(), nM(ss);
          var Ms = us(ss);
          if (Ms && ss.dataTransfer) try {
            ss.dataTransfer.dropEffect = "copy"
          } catch (qs) {}
          return Ms && ds && ds(ss), !1
        }), [ds, Es]),
        GM = (0, Ps.useCallback)((function(ss) {
          ss.preventDefault(), ss.persist(), nM(ss);
          var Ms = vM.current.filter((function(ss) {
              return Ts.current && Ts.current.contains(ss)
            })),
            qs = Ms.indexOf(ss.target); - 1 !== qs && Ms.splice(qs, 1), vM.current = Ms, Ms.length > 0 || (Rs({
            type: "setDraggedFiles",
            isDragActive: !1,
            isDragAccept: !1,
            isDragReject: !1
          }), us(ss) && Xs && Xs(ss))
        }), [Ts, Xs, Es]),
        ZM = (0, Ps.useCallback)((function(ss, Ms) {
          var qs = [],
            Ps = [];
          ss.forEach((function(ss) {
            var Ms = YM(Cs(ss, Is), 2),
              as = Ms[0],
              Ys = Ms[1],
              vs = YM(es(ss, gs, bs), 2),
              Fs = vs[0],
              zs = vs[1],
              Xs = ps ? ps(ss) : null;
            if (as && Fs && !Xs) qs.push(ss);
            else {
              var ds = [Ys, zs];
              Xs && (ds = ds.concat(Xs)), Ps.push({
                file: ss,
                errors: ds.filter((function(ss) {
                  return ss
                }))
              })
            }
          })), (!vs && qs.length > 1 || vs && Fs >= 1 && qs.length > Fs) && (qs.forEach((function(ss) {
            Ps.push({
              file: ss,
              errors: [ys]
            })
          })), qs.splice(0)), Rs({
            acceptedFiles: qs,
            fileRejections: Ps,
            type: "setFiles"
          }), os && os(qs, Ps, Ms), Ps.length > 0 && Os && Os(Ps, Ms), qs.length > 0 && Bs && Bs(qs, Ms)
        }), [Rs, vs, Is, gs, bs, Fs, os, Bs, Os, ps]),
        UM = (0, Ps.useCallback)((function(ss) {
          ss.preventDefault(), ss.persist(), nM(ss), vM.current = [], us(ss) && Promise.resolve(Ys(ss)).then((function(Ms) {
            Ns(ss) && !Es || ZM(Ms, ss)
          })).catch((function(ss) {
            return OM(ss)
          })), Rs({
            type: "reset"
          })
        }), [Ys, ZM, OM, Es]),
        QM = (0, Ps.useCallback)((function() {
          if (bM.current) {
            Rs({
              type: "openDialog"
            }), xs();
            var ss = {
              multiple: vs,
              types: ks
            };
            window.showOpenFilePicker(ss).then((function(ss) {
              return Ys(ss)
            })).then((function(ss) {
              ZM(ss, null), Rs({
                type: "closeDialog"
              })
            })).catch((function(ss) {
              var Ms;
              (Ms = ss) instanceof DOMException && ("AbortError" === Ms.name || Ms.code === Ms.ABORT_ERR) ? (Ls(ss), Rs({
                type: "closeDialog"
              })) : ! function(ss) {
                return ss instanceof DOMException && ("SecurityError" === ss.name || ss.code === ss.SECURITY_ERR)
              }(ss) ? OM(ss) : (bM.current = !1, ls.current ? (ls.current.value = null, ls.current.click()) : OM(new Error("Cannot open the file picker because the https://developer.mozilla.org/en-US/docs/Web/API/File_System_Access_API is not supported and no <input> was provided.")))
            }))
          } else ls.current && (Rs({
            type: "openDialog"
          }), xs(), ls.current.value = null, ls.current.click())
        }), [Rs, xs, Ls, ts, ZM, OM, ks, vs]),
        WM = (0, Ps.useCallback)((function(ss) {
          Ts.current && Ts.current.isEqualNode(ss.target) && (" " !== ss.key && "Enter" !== ss.key && 32 !== ss.keyCode && 13 !== ss.keyCode || (ss.preventDefault(), QM()))
        }), [Ts, QM]),
        EM = (0, Ps.useCallback)((function() {
          Rs({
            type: "focus"
          })
        }), []),
        cM = (0, Ps.useCallback)((function() {
          Rs({
            type: "blur"
          })
        }), []),
        SM = (0, Ps.useCallback)((function() {
          Us || (! function() {
            var ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window.navigator.userAgent;
            return function(ss) {
              return -1 !== ss.indexOf("MSIE") || -1 !== ss.indexOf("Trident/")
            }(ss) || function(ss) {
              return -1 !== ss.indexOf("Edge/")
            }(ss)
          }() ? QM() : setTimeout(QM, 0))
        }), [Us, QM]),
        pM = function(ss) {
          return as ? null : ss
        },
        HM = function(ss) {
          return Qs ? null : pM(ss)
        },
        KM = function(ss) {
          return Ws ? null : pM(ss)
        },
        nM = function(ss) {
          Es && ss.stopPropagation()
        },
        IM = (0, Ps.useMemo)((function() {
          return function() {
            var ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
              Ms = ss.refKey,
              qs = void 0 === Ms ? "ref" : Ms,
              Ps = ss.role,
              Ys = ss.onKeyDown,
              bs = ss.onFocus,
              gs = ss.onBlur,
              vs = ss.onClick,
              Fs = ss.onDragEnter,
              zs = ss.onDragOver,
              Xs = ss.onDragLeave,
              ds = ss.onDrop,
              os = XM(ss, qM);
            return FM(FM(zM({
              onKeyDown: HM(ws(Ys, WM)),
              onFocus: HM(ws(bs, EM)),
              onBlur: HM(ws(gs, cM)),
              onClick: pM(ws(vs, SM)),
              onDragEnter: KM(ws(Fs, DM)),
              onDragOver: KM(ws(zs, tM)),
              onDragLeave: KM(ws(Xs, GM)),
              onDrop: KM(ws(ds, UM)),
              role: "string" === typeof Ps && "" !== Ps ? Ps : "presentation"
            }, qs, Ts), as || Qs ? {} : {
              tabIndex: 0
            }), os)
          }
        }), [Ts, WM, EM, cM, SM, DM, tM, GM, UM, Qs, Ws, as]),
        kM = (0, Ps.useCallback)((function(ss) {
          ss.stopPropagation()
        }), []),
        xM = (0, Ps.useMemo)((function() {
          return function() {
            var ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
              Ms = ss.refKey,
              qs = void 0 === Ms ? "ref" : Ms,
              Ps = ss.onChange,
              as = ss.onClick,
              Ys = XM(ss, PM);
            return FM(FM({}, zM({
              accept: Is,
              multiple: vs,
              type: "file",
              style: {
                display: "none"
              },
              onChange: pM(ws(Ps, UM)),
              onClick: pM(ws(as, kM)),
              tabIndex: -1
            }, qs, ls)), Ys)
          }
        }), [ls, qs, vs, UM, as]);
      return FM(FM({}, fs), {}, {
        Wy: sM && !as,
        getRootProps: IM,
        getInputProps: xM,
        rootRef: Ts,
        inputRef: ls,
        open: pM(QM)
      })
    }

    function JM(ss, Ms) {
      switch (Ms.type) {
        case "focus":
          return FM(FM({}, ss), {}, {
            Wy: !0
          });
        case "blur":
          return FM(FM({}, ss), {}, {
            Wy: !1
          });
        case "openDialog":
          return FM(FM({}, BM), {}, {
            isFileDialogActive: !0
          });
        case "closeDialog":
          return FM(FM({}, ss), {}, {
            isFileDialogActive: !1
          });
        case "setDraggedFiles":
          return FM(FM({}, ss), {}, {
            isDragActive: Ms.isDragActive,
            isDragAccept: Ms.isDragAccept,
            isDragReject: Ms.isDragReject
          });
        case "setFiles":
          return FM(FM({}, ss), {}, {
            acceptedFiles: Ms.acceptedFiles,
            fileRejections: Ms.fileRejections
          });
        case "reset":
          return FM({}, BM);
        default:
          return ss
      }
    }

    function iM() {}
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);