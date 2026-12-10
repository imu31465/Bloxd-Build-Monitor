export const id = 135;
export const ids = [135];
export const modules = {
  7261: (ss, ws) => {
    ws.e = function(ss, ws) {
      if (ss && ws) {
        var Gs = Array.isArray(ws) ? ws : ws.split(","),
          us = ss.name || "",
          ns = (ss.type || "").toLowerCase(),
          cs = ns.replace(/\/.*$/, "");
        return Gs.some((function(ss) {
          var ws = ss.trim().toLowerCase();
          return "." === ws.charAt(0) ? us.toLowerCase().endsWith(ws) : ws.endsWith("/*") ? cs === ws.replace(/\/.*$/, "") : ns === ws
        }))
      }
      return !0
    }
  },
  7242: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => qw
    });
    var us = Gs(67),
      ns = Gs(7244),
      cs = Gs.n(ns);

    function Es(ss, ws, Gs, us) {
      return new(Gs || (Gs = Promise))((function(ns, cs) {
        function Es(ss) {
          try {
            bs(us.next(ss))
          } catch (ws) {
            cs(ws)
          }
        }

        function Ks(ss) {
          try {
            bs(us.throw(ss))
          } catch (ws) {
            cs(ws)
          }
        }

        function bs(ss) {
          var ws;
          ss.done ? ns(ss.value) : (ws = ss.value, ws instanceof Gs ? ws : new Gs((function(ss) {
            ss(ws)
          }))).then(Es, Ks)
        }
        bs((us = us.apply(ss, ws || [])).next())
      }))
    }

    function Ks(ss, ws) {
      var Gs, us, ns, cs, Es = {
        label: 0,
        sent: function() {
          if (1 & ns[0]) throw ns[1];
          return ns[1]
        },
        trys: [],
        ops: []
      };
      return cs = {
        next: Ks(0),
        throw: Ks(1),
        return: Ks(2)
      }, "function" === typeof Symbol && (cs[Symbol.iterator] = function() {
        return this
      }), cs;

      function Ks(Ks) {
        return function(bs) {
          return function(Ks) {
            if (Gs) throw new TypeError("Generator is already executing.");
            for (; cs && (cs = 0, Ks[0] && (Es = 0)), Es;) try {
              if (Gs = 1, us && (ns = 2 & Ks[0] ? us.return : Ks[0] ? us.throw || ((ns = us.return) && ns.call(us), 0) : us.next) && !(ns = ns.call(us, Ks[1])).done) return ns;
              switch (us = 0, ns && (Ks = [2 & Ks[0], ns.value]), Ks[0]) {
                case 0:
                case 1:
                  ns = Ks;
                  break;
                case 4:
                  return Es.label++, {
                    value: Ks[1],
                    done: !1
                  };
                case 5:
                  Es.label++, us = Ks[1], Ks = [0];
                  continue;
                case 7:
                  Ks = Es.ops.pop(), Es.trys.pop();
                  continue;
                default:
                  if (!(ns = (ns = Es.trys).length > 0 && ns[ns.length - 1]) && (6 === Ks[0] || 2 === Ks[0])) {
                    Es = 0;
                    continue
                  }
                  if (3 === Ks[0] && (!ns || Ks[1] > ns[0] && Ks[1] < ns[3])) {
                    Es.label = Ks[1];
                    break
                  }
                  if (6 === Ks[0] && Es.label < ns[1]) {
                    Es.label = ns[1], ns = Ks;
                    break
                  }
                  if (ns && Es.label < ns[2]) {
                    Es.label = ns[2], Es.ops.push(Ks);
                    break
                  }
                  ns[2] && Es.ops.pop(), Es.trys.pop();
                  continue
              }
              Ks = ws.call(ss, Es)
            } catch (bs) {
              Ks = [6, bs], us = 0
            } finally {
              Gs = ns = 0
            }
            if (5 & Ks[0]) throw Ks[1];
            return {
              value: Ks[0] ? Ks[1] : void 0,
              done: !0
            }
          }([Ks, bs])
        }
      }
    }
    Object.create;

    function bs(ss, ws) {
      var Gs = "function" === typeof Symbol && ss[Symbol.iterator];
      if (!Gs) return ss;
      var us, ns, cs = Gs.call(ss),
        Es = [];
      try {
        for (;
          (void 0 === ws || ws-- > 0) && !(us = cs.next()).done;) Es.push(us.value)
      } catch (Ks) {
        ns = {
          error: Ks
        }
      } finally {
        try {
          us && !us.done && (Gs = cs.return) && Gs.call(cs)
        } finally {
          if (ns) throw ns.error
        }
      }
      return Es
    }

    function os(ss, ws, Gs) {
      if (Gs || 2 === arguments.length)
        for (var us, ns = 0, cs = ws.length; ns < cs; ns++) !us && ns in ws || (us || (us = Array.prototype.slice.call(ws, 0, ns)), us[ns] = ws[ns]);
      return ss.concat(us || Array.prototype.slice.call(ws))
    }
    Object.create;
    "function" === typeof SuppressedError && SuppressedError;
    var Zs = new Map([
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
      ["Go", "application/vnd.ms-outlook"]
    ]);

    function Us(ss, ws) {
      var Gs = function(ss) {
        var ws = ss.name;
        if (ws && -1 !== ws.lastIndexOf(".") && !ss.type) {
          var Gs = ws.split(".").pop().toLowerCase(),
            us = Zs.get(Gs);
          us && Object.defineProperty(ss, "type", {
            value: us,
            writable: !1,
            configurable: !1,
            enumerable: !0
          })
        }
        return ss
      }(ss);
      if ("string" !== typeof Gs.path) {
        var us = ss.webkitRelativePath;
        Object.defineProperty(Gs, "path", {
          value: "string" === typeof ws ? ws : "string" === typeof us && us.length > 0 ? us : ss.name,
          writable: !1,
          configurable: !1,
          enumerable: !0
        })
      }
      return Gs
    }
    var Ps = [".DS_Store", "Thumbs.db"];

    function xs(ss) {
      return "object" === typeof ss && null !== ss
    }

    function qs(ss) {
      return ls(ss.target.files).map((function(ss) {
        return Us(ss)
      }))
    }

    function ks(ss) {
      return Es(this, void 0, void 0, (function() {
        return Ks(this, (function(ws) {
          switch (ws.label) {
            case 0:
              return [4, Promise.all(ss.map((function(ss) {
                return ss.getFile()
              })))];
            case 1:
              return [2, ws.sent().map((function(ss) {
                return Us(ss)
              }))]
          }
        }))
      }))
    }

    function Qs(ss, ws) {
      return Es(this, void 0, void 0, (function() {
        var Gs;
        return Ks(this, (function(us) {
          switch (us.label) {
            case 0:
              return ss.items ? (Gs = ls(ss.items).filter((function(ss) {
                return "file" === ss.kind
              })), "drop" !== ws ? [2, Gs] : [4, Promise.all(Gs.map(Cs))]) : [3, 2];
            case 1:
              return [2, Ms(ms(us.sent()))];
            case 2:
              return [2, Ms(ls(ss.files).map((function(ss) {
                return Us(ss)
              })))]
          }
        }))
      }))
    }

    function Ms(ss) {
      return ss.filter((function(ss) {
        return -1 === Ps.indexOf(ss.name)
      }))
    }

    function ls(ss) {
      if (null === ss) return [];
      for (var ws = [], Gs = 0; Gs < ss.length; Gs++) {
        var us = ss[Gs];
        ws.push(us)
      }
      return ws
    }

    function Cs(ss) {
      if ("function" !== typeof ss.webkitGetAsEntry) return gs(ss);
      var ws = ss.webkitGetAsEntry();
      return ws && ws.isDirectory ? Ds(ws) : gs(ss)
    }

    function ms(ss) {
      return ss.reduce((function(ss, ws) {
        return os(os([], bs(ss), !1), bs(Array.isArray(ws) ? ms(ws) : [ws]), !1)
      }), [])
    }

    function gs(ss) {
      var ws = ss.getAsFile();
      if (!ws) return Promise.reject("".concat(ss, " is not a File"));
      var Gs = Us(ws);
      return Promise.resolve(Gs)
    }

    function rs(ss) {
      return Es(this, void 0, void 0, (function() {
        return Ks(this, (function(ws) {
          return [2, ss.isDirectory ? Ds(ss) : ys(ss)]
        }))
      }))
    }

    function Ds(ss) {
      var ws = ss.createReader();
      return new Promise((function(ss, Gs) {
        var us = [];
        ! function ns() {
          var cs = this;
          ws.readEntries((function(ws) {
            return Es(cs, void 0, void 0, (function() {
              var cs, Es, bs;
              return Ks(this, (function(Ks) {
                switch (Ks.label) {
                  case 0:
                    if (ws.length) return [3, 5];
                    Ks.label = 1;
                  case 1:
                    return Ks.trys.push([1, 3, , 4]), [4, Promise.all(us)];
                  case 2:
                    return cs = Ks.sent(), ss(cs), [3, 4];
                  case 3:
                    return Es = Ks.sent(), Gs(Es), [3, 4];
                  case 4:
                    return [3, 6];
                  case 5:
                    bs = Promise.all(ws.map(rs)), us.push(bs), ns(), Ks.label = 6;
                  case 6:
                    return [2]
                }
              }))
            }))
          }), (function(ss) {
            Gs(ss)
          }))
        }()
      }))
    }

    function ys(ss) {
      return Es(this, void 0, void 0, (function() {
        return Ks(this, (function(ws) {
          return [2, new Promise((function(ws, Gs) {
            ss.file((function(Gs) {
              var us = Us(Gs, ss.fullPath);
              ws(us)
            }), (function(ss) {
              Gs(ss)
            }))
          }))]
        }))
      }))
    }
    var Fs = Gs(7261);

    function zs(ss) {
      return function(ss) {
        if (Array.isArray(ss)) return Ts(ss)
      }(ss) || function(ss) {
        if ("undefined" !== typeof Symbol && null != ss[Symbol.iterator] || null != ss["@@iterator"]) return Array.from(ss)
      }(ss) || Hs(ss) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Os(ss, ws) {
      var Gs = Object.keys(ss);
      if (Object.getOwnPropertySymbols) {
        var us = Object.getOwnPropertySymbols(ss);
        ws && (us = us.filter((function(ws) {
          return Object.getOwnPropertyDescriptor(ss, ws).enumerable
        }))), Gs.push.apply(Gs, us)
      }
      return Gs
    }

    function Is(ss) {
      for (var ws = 1; ws < arguments.length; ws++) {
        var Gs = null != arguments[ws] ? arguments[ws] : {};
        ws % 2 ? Os(Object(Gs), !0).forEach((function(ws) {
          es(ss, ws, Gs[ws])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ss, Object.getOwnPropertyDescriptors(Gs)) : Os(Object(Gs)).forEach((function(ws) {
          Object.defineProperty(ss, ws, Object.getOwnPropertyDescriptor(Gs, ws))
        }))
      }
      return ss
    }

    function es(ss, ws, Gs) {
      return ws in ss ? Object.defineProperty(ss, ws, {
        value: Gs,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ss[ws] = Gs, ss
    }

    function Bs(ss, ws) {
      return function(ss) {
        if (Array.isArray(ss)) return ss
      }(ss) || function(ss, ws) {
        var Gs = null == ss ? null : "undefined" !== typeof Symbol && ss[Symbol.iterator] || ss["@@iterator"];
        if (null == Gs) return;
        var us, ns, cs = [],
          Es = !0,
          Ks = !1;
        try {
          for (Gs = Gs.call(ss); !(Es = (us = Gs.next()).done) && (cs.push(us.value), !ws || cs.length !== ws); Es = !0);
        } catch (bs) {
          Ks = !0, ns = bs
        } finally {
          try {
            Es || null == Gs.return || Gs.return()
          } finally {
            if (Ks) throw ns
          }
        }
        return cs
      }(ss, ws) || Hs(ss, ws) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Hs(ss, ws) {
      if (ss) {
        if ("string" === typeof ss) return Ts(ss, ws);
        var Gs = Object.prototype.toString.call(ss).slice(8, -1);
        return "Object" === Gs && ss.constructor && (Gs = ss.constructor.name), "Map" === Gs || "Set" === Gs ? Array.from(ss) : "Arguments" === Gs || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Gs) ? Ts(ss, ws) : void 0
      }
    }

    function Ts(ss, ws) {
      (null == ws || ws > ss.length) && (ws = ss.length);
      for (var Gs = 0, us = new Array(ws); Gs < ws; Gs++) us[Gs] = ss[Gs];
      return us
    }
    var hs = "file-invalid-type",
      Ss = "file-too-large",
      ts = "file-too-small",
      Rs = "too-many-files",
      Ws = function(ss) {
        ss = Array.isArray(ss) && 1 === ss.length ? ss[0] : ss;
        var ws = Array.isArray(ss) ? "one of ".concat(ss.join(", ")) : ss;
        return {
          code: hs,
          message: "File type must be ".concat(ws)
        }
      },
      Vs = function(ss) {
        return {
          code: Ss,
          message: "File is larger than ".concat(ss, " ").concat(1 === ss ? "byte" : "bytes")
        }
      },
      Ls = function(ss) {
        return {
          code: ts,
          message: "File is smaller than ".concat(ss, " ").concat(1 === ss ? "byte" : "bytes")
        }
      },
      ps = {
        code: Rs,
        message: "Too many files"
      };

    function vs(ss, ws) {
      var Gs = "application/x-moz-file" === ss.type || (0, Fs.e)(ss, ws);
      return [Gs, Gs ? null : Ws(ws)]
    }

    function Ys(ss, ws, Gs) {
      if (as(ss.size))
        if (as(ws) && as(Gs)) {
          if (ss.size > Gs) return [!1, Vs(Gs)];
          if (ss.size < ws) return [!1, Ls(ws)]
        } else {
          if (as(ws) && ss.size < ws) return [!1, Ls(ws)];
          if (as(Gs) && ss.size > Gs) return [!1, Vs(Gs)]
        } return [!0, null]
    }

    function as(ss) {
      return void 0 !== ss && null !== ss
    }

    function fs(ss) {
      return "function" === typeof ss.isPropagationStopped ? ss.isPropagationStopped() : "undefined" !== typeof ss.cancelBubble && ss.cancelBubble
    }

    function Ns(ss) {
      return ss.dataTransfer ? Array.prototype.some.call(ss.dataTransfer.types, (function(ss) {
        return "Files" === ss || "application/x-moz-file" === ss
      })) : !!ss.target && !!ss.target.files
    }

    function Xs(ss) {
      ss.preventDefault()
    }

    function As() {
      for (var ss = arguments.length, ws = new Array(ss), Gs = 0; Gs < ss; Gs++) ws[Gs] = arguments[Gs];
      return function(ss) {
        for (var Gs = arguments.length, us = new Array(Gs > 1 ? Gs - 1 : 0), ns = 1; ns < Gs; ns++) us[ns - 1] = arguments[ns];
        return ws.some((function(ws) {
          return !fs(ss) && ws && ws.apply(void 0, [ss].concat(us)), fs(ss)
        }))
      }
    }

    function ds(ss) {
      return "audio/*" === ss || "video/*" === ss || "image/*" === ss || "text/*" === ss || /\w+\/[-+.\w]+/g.test(ss)
    }

    function is(ss) {
      return /^.*\.[\w]+$/.test(ss)
    }
    var sw = ["children"],
      ww = ["open"],
      Gw = ["refKey", "role", "onKeyDown", "onFocus", "onBlur", "onClick", "onDragEnter", "onDragOver", "onDragLeave", "onDrop"],
      uw = ["refKey", "onChange", "onClick"];

    function nw(ss) {
      return function(ss) {
        if (Array.isArray(ss)) return Kw(ss)
      }(ss) || function(ss) {
        if ("undefined" !== typeof Symbol && null != ss[Symbol.iterator] || null != ss["@@iterator"]) return Array.from(ss)
      }(ss) || Jw(ss) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Ew(ss, ws) {
      return function(ss) {
        if (Array.isArray(ss)) return ss
      }(ss) || function(ss, ws) {
        var Gs = null == ss ? null : "undefined" !== typeof Symbol && ss[Symbol.iterator] || ss["@@iterator"];
        if (null == Gs) return;
        var us, ns, cs = [],
          Es = !0,
          Ks = !1;
        try {
          for (Gs = Gs.call(ss); !(Es = (us = Gs.next()).done) && (cs.push(us.value), !ws || cs.length !== ws); Es = !0);
        } catch (bs) {
          Ks = !0, ns = bs
        } finally {
          try {
            Es || null == Gs.return || Gs.return()
          } finally {
            if (Ks) throw ns
          }
        }
        return cs
      }(ss, ws) || Jw(ss, ws) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Jw(ss, ws) {
      if (ss) {
        if ("string" === typeof ss) return Kw(ss, ws);
        var Gs = Object.prototype.toString.call(ss).slice(8, -1);
        return "Object" === Gs && ss.constructor && (Gs = ss.constructor.name), "Map" === Gs || "Set" === Gs ? Array.from(ss) : "Arguments" === Gs || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Gs) ? Kw(ss, ws) : void 0
      }
    }

    function Kw(ss, ws) {
      (null == ws || ws > ss.length) && (ws = ss.length);
      for (var Gs = 0, us = new Array(ws); Gs < ws; Gs++) us[Gs] = ss[Gs];
      return us
    }

    function jw(ss, ws) {
      var Gs = Object.keys(ss);
      if (Object.getOwnPropertySymbols) {
        var us = Object.getOwnPropertySymbols(ss);
        ws && (us = us.filter((function(ws) {
          return Object.getOwnPropertyDescriptor(ss, ws).enumerable
        }))), Gs.push.apply(Gs, us)
      }
      return Gs
    }

    function bw(ss) {
      for (var ws = 1; ws < arguments.length; ws++) {
        var Gs = null != arguments[ws] ? arguments[ws] : {};
        ws % 2 ? jw(Object(Gs), !0).forEach((function(ws) {
          ow(ss, ws, Gs[ws])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ss, Object.getOwnPropertyDescriptors(Gs)) : jw(Object(Gs)).forEach((function(ws) {
          Object.defineProperty(ss, ws, Object.getOwnPropertyDescriptor(Gs, ws))
        }))
      }
      return ss
    }

    function ow(ss, ws, Gs) {
      return ws in ss ? Object.defineProperty(ss, ws, {
        value: Gs,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ss[ws] = Gs, ss
    }

    function Zw(ss, ws) {
      if (null == ss) return {};
      var Gs, us, ns = function(ss, ws) {
        if (null == ss) return {};
        var Gs, us, ns = {},
          cs = Object.keys(ss);
        for (us = 0; us < cs.length; us++) Gs = cs[us], ws.indexOf(Gs) >= 0 || (ns[Gs] = ss[Gs]);
        return ns
      }(ss, ws);
      if (Object.getOwnPropertySymbols) {
        var cs = Object.getOwnPropertySymbols(ss);
        for (us = 0; us < cs.length; us++) Gs = cs[us], ws.indexOf(Gs) >= 0 || Object.prototype.propertyIsEnumerable.call(ss, Gs) && (ns[Gs] = ss[Gs])
      }
      return ns
    }
    var Uw = (0, us.forwardRef)((function(ss, ws) {
      var Gs = ss.children,
        ns = qw(Zw(ss, sw)),
        cs = ns.open,
        Es = Zw(ns, ww);
      return (0, us.useImperativeHandle)(ws, (function() {
        return {
          open: cs
        }
      }), [cs]), us.createElement(us.Fragment, null, Gs(bw(bw({}, Es), {}, {
        open: cs
      })))
    }));
    Uw.displayName = "Dropzone";
    var Pw = {
      disabled: !1,
      getFilesFromEvent: function(ss) {
        return Es(this, void 0, void 0, (function() {
          return Ks(this, (function(ws) {
            return xs(ss) && xs(ss.dataTransfer) ? [2, Qs(ss.dataTransfer, ss.type)] : function(ss) {
              return xs(ss) && xs(ss.target)
            }(ss) ? [2, qs(ss)] : Array.isArray(ss) && ss.every((function(ss) {
              return "getFile" in ss && "function" === typeof ss.getFile
            })) ? [2, ks(ss)] : [2, []]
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
    Uw.defaultProps = Pw, Uw.propTypes = {
      children: cs().func,
      accept: cs().objectOf(cs().arrayOf(cs().string)),
      multiple: cs().bool,
      preventDropOnDocument: cs().bool,
      noClick: cs().bool,
      noKeyboard: cs().bool,
      noDrag: cs().bool,
      noDragEventsBubbling: cs().bool,
      minSize: cs().number,
      maxSize: cs().number,
      maxFiles: cs().number,
      disabled: cs().bool,
      getFilesFromEvent: cs().func,
      onFileDialogCancel: cs().func,
      onFileDialogOpen: cs().func,
      useFsAccessApi: cs().bool,
      autoFocus: cs().bool,
      onDragEnter: cs().func,
      onDragLeave: cs().func,
      onDragOver: cs().func,
      onDrop: cs().func,
      onDropAccepted: cs().func,
      onDropRejected: cs().func,
      onError: cs().func,
      validator: cs().func
    };
    var xw = {
      vy: !1,
      isFileDialogActive: !1,
      isDragActive: !1,
      isDragAccept: !1,
      isDragReject: !1,
      acceptedFiles: [],
      fileRejections: []
    };

    function qw() {
      var ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        ws = bw(bw({}, Pw), ss),
        Gs = ws.accept,
        ns = ws.disabled,
        cs = ws.getFilesFromEvent,
        Es = ws.maxSize,
        Ks = ws.minSize,
        bs = ws.multiple,
        os = ws.maxFiles,
        Zs = ws.onDragEnter,
        Us = ws.onDragLeave,
        Ps = ws.onDragOver,
        xs = ws.onDrop,
        qs = ws.onDropAccepted,
        ks = ws.onDropRejected,
        Qs = ws.onFileDialogCancel,
        Ms = ws.onFileDialogOpen,
        ls = ws.useFsAccessApi,
        Cs = ws.autoFocus,
        ms = ws.preventDropOnDocument,
        gs = ws.noClick,
        rs = ws.noKeyboard,
        Ds = ws.noDrag,
        ys = ws.noDragEventsBubbling,
        Fs = ws.onError,
        Os = ws.validator,
        Hs = (0, us.useMemo)((function() {
          return function(ss) {
            if (as(ss)) return Object.entries(ss).reduce((function(ss, ws) {
              var Gs = Bs(ws, 2),
                us = Gs[0],
                ns = Gs[1];
              return [].concat(zs(ss), [us], zs(ns))
            }), []).filter((function(ss) {
              return ds(ss) || is(ss)
            })).join(",")
          }(Gs)
        }), [Gs]),
        Ts = (0, us.useMemo)((function() {
          return function(ss) {
            return as(ss) ? [{
              description: "Files",
              accept: Object.entries(ss).filter((function(ss) {
                var ws = Bs(ss, 2),
                  Gs = ws[0],
                  us = ws[1],
                  ns = !0;
                return ds(Gs) || (console.warn('Skipped "'.concat(Gs, '" because it is not a valid MIME type. Check https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types/Common_types for a list of valid MIME types.')), ns = !1), Array.isArray(us) && us.every(is) || (console.warn('Skipped "'.concat(Gs, '" because an invalid file extension was provided.')), ns = !1), ns
              })).reduce((function(ss, ws) {
                var Gs = Bs(ws, 2),
                  us = Gs[0],
                  ns = Gs[1];
                return Is(Is({}, ss), {}, es({}, us, ns))
              }), {})
            }] : ss
          }(Gs)
        }), [Gs]),
        hs = (0, us.useMemo)((function() {
          return "function" === typeof Ms ? Ms : Qw
        }), [Ms]),
        Ss = (0, us.useMemo)((function() {
          return "function" === typeof Qs ? Qs : Qw
        }), [Qs]),
        ts = (0, us.useRef)(null),
        Rs = (0, us.useRef)(null),
        Ws = Ew((0, us.useReducer)(kw, xw), 2),
        Vs = Ws[0],
        Ls = Ws[1],
        sw = Vs.vy,
        ww = Vs.isFileDialogActive,
        Jw = (0, us.useRef)("undefined" !== typeof window && window.isSecureContext && ls && "showOpenFilePicker" in window),
        Kw = function() {
          !Jw.current && ww && setTimeout((function() {
            Rs.current && (Rs.current.files.length || (Ls({
              type: "closeDialog"
            }), Ss()))
          }), 300)
        };
      (0, us.useEffect)((function() {
        return window.addEventListener("focus", Kw, !1),
          function() {
            window.removeEventListener("focus", Kw, !1)
          }
      }), [Rs, ww, Ss, Jw]);
      var jw = (0, us.useRef)([]),
        Uw = function(ss) {
          ts.current && ts.current.contains(ss.target) || (ss.preventDefault(), jw.current = [])
        };
      (0, us.useEffect)((function() {
        return ms && (document.addEventListener("dragover", Xs, !1), document.addEventListener("drop", Uw, !1)),
          function() {
            ms && (document.removeEventListener("dragover", Xs), document.removeEventListener("drop", Uw))
          }
      }), [ts, ms]), (0, us.useEffect)((function() {
        return !ns && Cs && ts.current && ts.current.focus(),
          function() {}
      }), [ts, Cs, ns]);
      var qw = (0, us.useCallback)((function(ss) {
          Fs ? Fs(ss) : console.error(ss)
        }), [Fs]),
        Mw = (0, us.useCallback)((function(ss) {
          ss.preventDefault(), ss.persist(), Bw(ss), jw.current = [].concat(nw(jw.current), [ss.target]), Ns(ss) && Promise.resolve(cs(ss)).then((function(ws) {
            if (!fs(ss) || ys) {
              var Gs = ws.length,
                us = Gs > 0 && function(ss) {
                  var ws = ss.files,
                    Gs = ss.accept,
                    us = ss.minSize,
                    ns = ss.maxSize,
                    cs = ss.multiple,
                    Es = ss.maxFiles,
                    Ks = ss.validator;
                  return !(!cs && ws.length > 1 || cs && Es >= 1 && ws.length > Es) && ws.every((function(ss) {
                    var ws = Bs(vs(ss, Gs), 1)[0],
                      cs = Bs(Ys(ss, us, ns), 1)[0],
                      Es = Ks ? Ks(ss) : null;
                    return ws && cs && !Es
                  }))
                }({
                  files: ws,
                  accept: Hs,
                  minSize: Ks,
                  maxSize: Es,
                  multiple: bs,
                  maxFiles: os,
                  validator: Os
                });
              Ls({
                isDragAccept: us,
                isDragReject: Gs > 0 && !us,
                isDragActive: !0,
                type: "setDraggedFiles"
              }), Zs && Zs(ss)
            }
          })).catch((function(ss) {
            return qw(ss)
          }))
        }), [cs, Zs, qw, ys, Hs, Ks, Es, bs, os, Os]),
        lw = (0, us.useCallback)((function(ss) {
          ss.preventDefault(), ss.persist(), Bw(ss);
          var ws = Ns(ss);
          if (ws && ss.dataTransfer) try {
            ss.dataTransfer.dropEffect = "copy"
          } catch (Gs) {}
          return ws && Ps && Ps(ss), !1
        }), [Ps, ys]),
        Cw = (0, us.useCallback)((function(ss) {
          ss.preventDefault(), ss.persist(), Bw(ss);
          var ws = jw.current.filter((function(ss) {
              return ts.current && ts.current.contains(ss)
            })),
            Gs = ws.indexOf(ss.target); - 1 !== Gs && ws.splice(Gs, 1), jw.current = ws, ws.length > 0 || (Ls({
            type: "setDraggedFiles",
            isDragActive: !1,
            isDragAccept: !1,
            isDragReject: !1
          }), Ns(ss) && Us && Us(ss))
        }), [ts, Us, ys]),
        mw = (0, us.useCallback)((function(ss, ws) {
          var Gs = [],
            us = [];
          ss.forEach((function(ss) {
            var ws = Ew(vs(ss, Hs), 2),
              ns = ws[0],
              cs = ws[1],
              bs = Ew(Ys(ss, Ks, Es), 2),
              os = bs[0],
              Zs = bs[1],
              Us = Os ? Os(ss) : null;
            if (ns && os && !Us) Gs.push(ss);
            else {
              var Ps = [cs, Zs];
              Us && (Ps = Ps.concat(Us)), us.push({
                file: ss,
                errors: Ps.filter((function(ss) {
                  return ss
                }))
              })
            }
          })), (!bs && Gs.length > 1 || bs && os >= 1 && Gs.length > os) && (Gs.forEach((function(ss) {
            us.push({
              file: ss,
              errors: [ps]
            })
          })), Gs.splice(0)), Ls({
            acceptedFiles: Gs,
            fileRejections: us,
            type: "setFiles"
          }), xs && xs(Gs, us, ws), us.length > 0 && ks && ks(us, ws), Gs.length > 0 && qs && qs(Gs, ws)
        }), [Ls, bs, Hs, Ks, Es, os, xs, qs, ks, Os]),
        gw = (0, us.useCallback)((function(ss) {
          ss.preventDefault(), ss.persist(), Bw(ss), jw.current = [], Ns(ss) && Promise.resolve(cs(ss)).then((function(ws) {
            fs(ss) && !ys || mw(ws, ss)
          })).catch((function(ss) {
            return qw(ss)
          })), Ls({
            type: "reset"
          })
        }), [cs, mw, qw, ys]),
        rw = (0, us.useCallback)((function() {
          if (Jw.current) {
            Ls({
              type: "openDialog"
            }), hs();
            var ss = {
              multiple: bs,
              types: Ts
            };
            window.showOpenFilePicker(ss).then((function(ss) {
              return cs(ss)
            })).then((function(ss) {
              mw(ss, null), Ls({
                type: "closeDialog"
              })
            })).catch((function(ss) {
              var ws;
              (ws = ss) instanceof DOMException && ("AbortError" === ws.name || ws.code === ws.ABORT_ERR) ? (Ss(ss), Ls({
                type: "closeDialog"
              })) : ! function(ss) {
                return ss instanceof DOMException && ("SecurityError" === ss.name || ss.code === ss.SECURITY_ERR)
              }(ss) ? qw(ss) : (Jw.current = !1, Rs.current ? (Rs.current.value = null, Rs.current.click()) : qw(new Error("Cannot open the file picker because the https://developer.mozilla.org/en-US/docs/Web/API/File_System_Access_API is not supported and no <input> was provided.")))
            }))
          } else Rs.current && (Ls({
            type: "openDialog"
          }), hs(), Rs.current.value = null, Rs.current.click())
        }), [Ls, hs, Ss, ls, mw, qw, Ts, bs]),
        Dw = (0, us.useCallback)((function(ss) {
          ts.current && ts.current.isEqualNode(ss.target) && (" " !== ss.key && "Enter" !== ss.key && 32 !== ss.keyCode && 13 !== ss.keyCode || (ss.preventDefault(), rw()))
        }), [ts, rw]),
        yw = (0, us.useCallback)((function() {
          Ls({
            type: "focus"
          })
        }), []),
        Fw = (0, us.useCallback)((function() {
          Ls({
            type: "blur"
          })
        }), []),
        zw = (0, us.useCallback)((function() {
          gs || (! function() {
            var ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window.navigator.userAgent;
            return function(ss) {
              return -1 !== ss.indexOf("MSIE") || -1 !== ss.indexOf("Trident/")
            }(ss) || function(ss) {
              return -1 !== ss.indexOf("Edge/")
            }(ss)
          }() ? rw() : setTimeout(rw, 0))
        }), [gs, rw]),
        Ow = function(ss) {
          return ns ? null : ss
        },
        Iw = function(ss) {
          return rs ? null : Ow(ss)
        },
        ew = function(ss) {
          return Ds ? null : Ow(ss)
        },
        Bw = function(ss) {
          ys && ss.stopPropagation()
        },
        Hw = (0, us.useMemo)((function() {
          return function() {
            var ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
              ws = ss.refKey,
              Gs = void 0 === ws ? "ref" : ws,
              us = ss.role,
              cs = ss.onKeyDown,
              Es = ss.onFocus,
              Ks = ss.onBlur,
              bs = ss.onClick,
              os = ss.onDragEnter,
              Zs = ss.onDragOver,
              Us = ss.onDragLeave,
              Ps = ss.onDrop,
              xs = Zw(ss, Gw);
            return bw(bw(ow({
              onKeyDown: Iw(As(cs, Dw)),
              onFocus: Iw(As(Es, yw)),
              onBlur: Iw(As(Ks, Fw)),
              onClick: Ow(As(bs, zw)),
              onDragEnter: ew(As(os, Mw)),
              onDragOver: ew(As(Zs, lw)),
              onDragLeave: ew(As(Us, Cw)),
              onDrop: ew(As(Ps, gw)),
              role: "string" === typeof us && "" !== us ? us : "presentation"
            }, Gs, ts), ns || rs ? {} : {
              tabIndex: 0
            }), xs)
          }
        }), [ts, Dw, yw, Fw, zw, Mw, lw, Cw, gw, rs, Ds, ns]),
        Tw = (0, us.useCallback)((function(ss) {
          ss.stopPropagation()
        }), []),
        hw = (0, us.useMemo)((function() {
          return function() {
            var ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
              ws = ss.refKey,
              Gs = void 0 === ws ? "ref" : ws,
              us = ss.onChange,
              ns = ss.onClick,
              cs = Zw(ss, uw);
            return bw(bw({}, ow({
              accept: Hs,
              multiple: bs,
              type: "file",
              style: {
                display: "none"
              },
              onChange: Ow(As(us, gw)),
              onClick: Ow(As(ns, Tw)),
              tabIndex: -1
            }, Gs, Rs)), cs)
          }
        }), [Rs, Gs, bs, gw, ns]);
      return bw(bw({}, Vs), {}, {
        vy: sw && !ns,
        getRootProps: Hw,
        getInputProps: hw,
        rootRef: ts,
        inputRef: Rs,
        open: Ow(rw)
      })
    }

    function kw(ss, ws) {
      switch (ws.type) {
        case "focus":
          return bw(bw({}, ss), {}, {
            vy: !0
          });
        case "blur":
          return bw(bw({}, ss), {}, {
            vy: !1
          });
        case "openDialog":
          return bw(bw({}, xw), {}, {
            isFileDialogActive: !0
          });
        case "closeDialog":
          return bw(bw({}, ss), {}, {
            isFileDialogActive: !1
          });
        case "setDraggedFiles":
          return bw(bw({}, ss), {}, {
            isDragActive: ws.isDragActive,
            isDragAccept: ws.isDragAccept,
            isDragReject: ws.isDragReject
          });
        case "setFiles":
          return bw(bw({}, ss), {}, {
            acceptedFiles: ws.acceptedFiles,
            fileRejections: ws.fileRejections
          });
        case "reset":
          return bw({}, xw);
        default:
          return ss
      }
    }

    function Qw() {}
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);