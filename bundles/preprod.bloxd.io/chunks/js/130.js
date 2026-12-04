export const id = 130;
export const ids = [130];
export const modules = {
  6783: (ss, ds) => {
    ds.e = function(ss, ds) {
      if (ss && ds) {
        var xs = Array.isArray(ds) ? ds : ds.split(","),
          fs = ss.name || "",
          Bs = (ss.type || "").toLowerCase(),
          Gs = Bs.replace(/\/.*$/, "");
        return xs.some((function(ss) {
          var ds = ss.trim().toLowerCase();
          return "." === ds.charAt(0) ? fs.toLowerCase().endsWith(ds) : ds.endsWith("/*") ? Gs === ds.replace(/\/.*$/, "") : Bs === ds
        }))
      }
      return !0
    }
  },
  6764: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => wj
    });
    var fs = xs(66),
      Bs = xs(6768),
      Gs = xs.n(Bs);

    function Ys(ss, ds, xs, fs) {
      return new(xs || (xs = Promise))((function(Bs, Gs) {
        function Ys(ss) {
          try {
            rs(fs.next(ss))
          } catch (ds) {
            Gs(ds)
          }
        }

        function Xs(ss) {
          try {
            rs(fs.throw(ss))
          } catch (ds) {
            Gs(ds)
          }
        }

        function rs(ss) {
          var ds;
          ss.done ? Bs(ss.value) : (ds = ss.value, ds instanceof xs ? ds : new xs((function(ss) {
            ss(ds)
          }))).then(Ys, Xs)
        }
        rs((fs = fs.apply(ss, ds || [])).next())
      }))
    }

    function Xs(ss, ds) {
      var xs, fs, Bs, Gs, Ys = {
        label: 0,
        sent: function() {
          if (1 & Bs[0]) throw Bs[1];
          return Bs[1]
        },
        trys: [],
        ops: []
      };
      return Gs = {
        next: Xs(0),
        throw: Xs(1),
        return: Xs(2)
      }, "function" === typeof Symbol && (Gs[Symbol.iterator] = function() {
        return this
      }), Gs;

      function Xs(Xs) {
        return function(rs) {
          return function(Xs) {
            if (xs) throw new TypeError("Generator is already executing.");
            for (; Gs && (Gs = 0, Xs[0] && (Ys = 0)), Ys;) try {
              if (xs = 1, fs && (Bs = 2 & Xs[0] ? fs.return : Xs[0] ? fs.throw || ((Bs = fs.return) && Bs.call(fs), 0) : fs.next) && !(Bs = Bs.call(fs, Xs[1])).done) return Bs;
              switch (fs = 0, Bs && (Xs = [2 & Xs[0], Bs.value]), Xs[0]) {
                case 0:
                case 1:
                  Bs = Xs;
                  break;
                case 4:
                  return Ys.label++, {
                    value: Xs[1],
                    done: !1
                  };
                case 5:
                  Ys.label++, fs = Xs[1], Xs = [0];
                  continue;
                case 7:
                  Xs = Ys.ops.pop(), Ys.trys.pop();
                  continue;
                default:
                  if (!(Bs = (Bs = Ys.trys).length > 0 && Bs[Bs.length - 1]) && (6 === Xs[0] || 2 === Xs[0])) {
                    Ys = 0;
                    continue
                  }
                  if (3 === Xs[0] && (!Bs || Xs[1] > Bs[0] && Xs[1] < Bs[3])) {
                    Ys.label = Xs[1];
                    break
                  }
                  if (6 === Xs[0] && Ys.label < Bs[1]) {
                    Ys.label = Bs[1], Bs = Xs;
                    break
                  }
                  if (Bs && Ys.label < Bs[2]) {
                    Ys.label = Bs[2], Ys.ops.push(Xs);
                    break
                  }
                  Bs[2] && Ys.ops.pop(), Ys.trys.pop();
                  continue
              }
              Xs = ds.call(ss, Ys)
            } catch (rs) {
              Xs = [6, rs], fs = 0
            } finally {
              xs = Bs = 0
            }
            if (5 & Xs[0]) throw Xs[1];
            return {
              value: Xs[0] ? Xs[1] : void 0,
              done: !0
            }
          }([Xs, rs])
        }
      }
    }
    Object.create;

    function rs(ss, ds) {
      var xs = "function" === typeof Symbol && ss[Symbol.iterator];
      if (!xs) return ss;
      var fs, Bs, Gs = xs.call(ss),
        Ys = [];
      try {
        for (;
          (void 0 === ds || ds-- > 0) && !(fs = Gs.next()).done;) Ys.push(fs.value)
      } catch (Xs) {
        Bs = {
          error: Xs
        }
      } finally {
        try {
          fs && !fs.done && (xs = Gs.return) && xs.call(Gs)
        } finally {
          if (Bs) throw Bs.error
        }
      }
      return Ys
    }

    function Es(ss, ds, xs) {
      if (xs || 2 === arguments.length)
        for (var fs, Bs = 0, Gs = ds.length; Bs < Gs; Bs++) !fs && Bs in ds || (fs || (fs = Array.prototype.slice.call(ds, 0, Bs)), fs[Bs] = ds[Bs]);
      return ss.concat(fs || Array.prototype.slice.call(ds))
    }
    Object.create;
    "function" === typeof SuppressedError && SuppressedError;
    var qs = new Map([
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
      ["XX", "application/vnd.ms-outlook"]
    ]);

    function Ns(ss, ds) {
      var xs = function(ss) {
        var ds = ss.name;
        if (ds && -1 !== ds.lastIndexOf(".") && !ss.type) {
          var xs = ds.split(".").pop().toLowerCase(),
            fs = qs.get(xs);
          fs && Object.defineProperty(ss, "type", {
            value: fs,
            writable: !1,
            configurable: !1,
            enumerable: !0
          })
        }
        return ss
      }(ss);
      if ("string" !== typeof xs.path) {
        var fs = ss.webkitRelativePath;
        Object.defineProperty(xs, "path", {
          value: "string" === typeof ds ? ds : "string" === typeof fs && fs.length > 0 ? fs : ss.name,
          writable: !1,
          configurable: !1,
          enumerable: !0
        })
      }
      return xs
    }
    var Ks = [".DS_Store", "Thumbs.db"];

    function ws(ss) {
      return "object" === typeof ss && null !== ss
    }

    function Ls(ss) {
      return Os(ss.target.files).map((function(ss) {
        return Ns(ss)
      }))
    }

    function Vs(ss) {
      return Ys(this, void 0, void 0, (function() {
        return Xs(this, (function(ds) {
          switch (ds.label) {
            case 0:
              return [4, Promise.all(ss.map((function(ss) {
                return ss.getFile()
              })))];
            case 1:
              return [2, ds.sent().map((function(ss) {
                return Ns(ss)
              }))]
          }
        }))
      }))
    }

    function Fs(ss, ds) {
      return Ys(this, void 0, void 0, (function() {
        var xs;
        return Xs(this, (function(fs) {
          switch (fs.label) {
            case 0:
              return ss.items ? (xs = Os(ss.items).filter((function(ss) {
                return "file" === ss.kind
              })), "drop" !== ds ? [2, xs] : [4, Promise.all(xs.map(ps))]) : [3, 2];
            case 1:
              return [2, is(us(fs.sent()))];
            case 2:
              return [2, is(Os(ss.files).map((function(ss) {
                return Ns(ss)
              })))]
          }
        }))
      }))
    }

    function is(ss) {
      return ss.filter((function(ss) {
        return -1 === Ks.indexOf(ss.name)
      }))
    }

    function Os(ss) {
      if (null === ss) return [];
      for (var ds = [], xs = 0; xs < ss.length; xs++) {
        var fs = ss[xs];
        ds.push(fs)
      }
      return ds
    }

    function ps(ss) {
      if ("function" !== typeof ss.webkitGetAsEntry) return gs(ss);
      var ds = ss.webkitGetAsEntry();
      return ds && ds.isDirectory ? Rs(ds) : gs(ss)
    }

    function us(ss) {
      return ss.reduce((function(ss, ds) {
        return Es(Es([], rs(ss), !1), rs(Array.isArray(ds) ? us(ds) : [ds]), !1)
      }), [])
    }

    function gs(ss) {
      var ds = ss.getAsFile();
      if (!ds) return Promise.reject("".concat(ss, " is not a File"));
      var xs = Ns(ds);
      return Promise.resolve(xs)
    }

    function es(ss) {
      return Ys(this, void 0, void 0, (function() {
        return Xs(this, (function(ds) {
          return [2, ss.isDirectory ? Rs(ss) : Ss(ss)]
        }))
      }))
    }

    function Rs(ss) {
      var ds = ss.createReader();
      return new Promise((function(ss, xs) {
        var fs = [];
        ! function Bs() {
          var Gs = this;
          ds.readEntries((function(ds) {
            return Ys(Gs, void 0, void 0, (function() {
              var Gs, Ys, rs;
              return Xs(this, (function(Xs) {
                switch (Xs.label) {
                  case 0:
                    if (ds.length) return [3, 5];
                    Xs.label = 1;
                  case 1:
                    return Xs.trys.push([1, 3, , 4]), [4, Promise.all(fs)];
                  case 2:
                    return Gs = Xs.sent(), ss(Gs), [3, 4];
                  case 3:
                    return Ys = Xs.sent(), xs(Ys), [3, 4];
                  case 4:
                    return [3, 6];
                  case 5:
                    rs = Promise.all(ds.map(es)), fs.push(rs), Bs(), Xs.label = 6;
                  case 6:
                    return [2]
                }
              }))
            }))
          }), (function(ss) {
            xs(ss)
          }))
        }()
      }))
    }

    function Ss(ss) {
      return Ys(this, void 0, void 0, (function() {
        return Xs(this, (function(ds) {
          return [2, new Promise((function(ds, xs) {
            ss.file((function(xs) {
              var fs = Ns(xs, ss.fullPath);
              ds(fs)
            }), (function(ss) {
              xs(ss)
            }))
          }))]
        }))
      }))
    }
    var bs = xs(6783);

    function Ws(ss) {
      return function(ss) {
        if (Array.isArray(ss)) return ys(ss)
      }(ss) || function(ss) {
        if ("undefined" !== typeof Symbol && null != ss[Symbol.iterator] || null != ss["@@iterator"]) return Array.from(ss)
      }(ss) || Ts(ss) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function cs(ss, ds) {
      var xs = Object.keys(ss);
      if (Object.getOwnPropertySymbols) {
        var fs = Object.getOwnPropertySymbols(ss);
        ds && (fs = fs.filter((function(ds) {
          return Object.getOwnPropertyDescriptor(ss, ds).enumerable
        }))), xs.push.apply(xs, fs)
      }
      return xs
    }

    function Hs(ss) {
      for (var ds = 1; ds < arguments.length; ds++) {
        var xs = null != arguments[ds] ? arguments[ds] : {};
        ds % 2 ? cs(Object(xs), !0).forEach((function(ds) {
          vs(ss, ds, xs[ds])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ss, Object.getOwnPropertyDescriptors(xs)) : cs(Object(xs)).forEach((function(ds) {
          Object.defineProperty(ss, ds, Object.getOwnPropertyDescriptor(xs, ds))
        }))
      }
      return ss
    }

    function vs(ss, ds, xs) {
      return ds in ss ? Object.defineProperty(ss, ds, {
        value: xs,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ss[ds] = xs, ss
    }

    function Us(ss, ds) {
      return function(ss) {
        if (Array.isArray(ss)) return ss
      }(ss) || function(ss, ds) {
        var xs = null == ss ? null : "undefined" !== typeof Symbol && ss[Symbol.iterator] || ss["@@iterator"];
        if (null == xs) return;
        var fs, Bs, Gs = [],
          Ys = !0,
          Xs = !1;
        try {
          for (xs = xs.call(ss); !(Ys = (fs = xs.next()).done) && (Gs.push(fs.value), !ds || Gs.length !== ds); Ys = !0);
        } catch (rs) {
          Xs = !0, Bs = rs
        } finally {
          try {
            Ys || null == xs.return || xs.return()
          } finally {
            if (Xs) throw Bs
          }
        }
        return Gs
      }(ss, ds) || Ts(ss, ds) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Ts(ss, ds) {
      if (ss) {
        if ("string" === typeof ss) return ys(ss, ds);
        var xs = Object.prototype.toString.call(ss).slice(8, -1);
        return "Object" === xs && ss.constructor && (xs = ss.constructor.name), "Map" === xs || "Set" === xs ? Array.from(ss) : "Arguments" === xs || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(xs) ? ys(ss, ds) : void 0
      }
    }

    function ys(ss, ds) {
      (null == ds || ds > ss.length) && (ds = ss.length);
      for (var xs = 0, fs = new Array(ds); xs < ds; xs++) fs[xs] = ss[xs];
      return fs
    }
    var Zs = "file-invalid-type",
      Cs = "file-too-large",
      As = "file-too-small",
      zs = "too-many-files",
      as = function(ss) {
        ss = Array.isArray(ss) && 1 === ss.length ? ss[0] : ss;
        var ds = Array.isArray(ss) ? "one of ".concat(ss.join(", ")) : ss;
        return {
          code: Zs,
          message: "File type must be ".concat(ds)
        }
      },
      ls = function(ss) {
        return {
          code: Cs,
          message: "File is larger than ".concat(ss, " ").concat(1 === ss ? "byte" : "bytes")
        }
      },
      os = function(ss) {
        return {
          code: As,
          message: "File is smaller than ".concat(ss, " ").concat(1 === ss ? "byte" : "bytes")
        }
      },
      ms = {
        code: zs,
        message: "Too many files"
      };

    function Is(ss, ds) {
      var xs = "application/x-moz-file" === ss.type || (0, bs.e)(ss, ds);
      return [xs, xs ? null : as(ds)]
    }

    function Qs(ss, ds, xs) {
      if (ks(ss.size))
        if (ks(ds) && ks(xs)) {
          if (ss.size > xs) return [!1, ls(xs)];
          if (ss.size < ds) return [!1, os(ds)]
        } else {
          if (ks(ds) && ss.size < ds) return [!1, os(ds)];
          if (ks(xs) && ss.size > xs) return [!1, ls(xs)]
        } return [!0, null]
    }

    function ks(ss) {
      return void 0 !== ss && null !== ss
    }

    function Ps(ss) {
      return "function" === typeof ss.isPropagationStopped ? ss.isPropagationStopped() : "undefined" !== typeof ss.cancelBubble && ss.cancelBubble
    }

    function ns(ss) {
      return ss.dataTransfer ? Array.prototype.some.call(ss.dataTransfer.types, (function(ss) {
        return "Files" === ss || "application/x-moz-file" === ss
      })) : !!ss.target && !!ss.target.files
    }

    function Ms(ss) {
      ss.preventDefault()
    }

    function ts() {
      for (var ss = arguments.length, ds = new Array(ss), xs = 0; xs < ss; xs++) ds[xs] = arguments[xs];
      return function(ss) {
        for (var xs = arguments.length, fs = new Array(xs > 1 ? xs - 1 : 0), Bs = 1; Bs < xs; Bs++) fs[Bs - 1] = arguments[Bs];
        return ds.some((function(ds) {
          return !Ps(ss) && ds && ds.apply(void 0, [ss].concat(fs)), Ps(ss)
        }))
      }
    }

    function hs(ss) {
      return "audio/*" === ss || "video/*" === ss || "image/*" === ss || "text/*" === ss || /\w+\/[-+.\w]+/g.test(ss)
    }

    function Ds(ss) {
      return /^.*\.[\w]+$/.test(ss)
    }
    var sj = ["children"],
      jj = ["open"],
      dj = ["refKey", "role", "onKeyDown", "onFocus", "onBlur", "onClick", "onDragEnter", "onDragOver", "onDragLeave", "onDrop"],
      xj = ["refKey", "onChange", "onClick"];

    function fj(ss) {
      return function(ss) {
        if (Array.isArray(ss)) return Gj(ss)
      }(ss) || function(ss) {
        if ("undefined" !== typeof Symbol && null != ss[Symbol.iterator] || null != ss["@@iterator"]) return Array.from(ss)
      }(ss) || Bj(ss) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Jj(ss, ds) {
      return function(ss) {
        if (Array.isArray(ss)) return ss
      }(ss) || function(ss, ds) {
        var xs = null == ss ? null : "undefined" !== typeof Symbol && ss[Symbol.iterator] || ss["@@iterator"];
        if (null == xs) return;
        var fs, Bs, Gs = [],
          Ys = !0,
          Xs = !1;
        try {
          for (xs = xs.call(ss); !(Ys = (fs = xs.next()).done) && (Gs.push(fs.value), !ds || Gs.length !== ds); Ys = !0);
        } catch (rs) {
          Xs = !0, Bs = rs
        } finally {
          try {
            Ys || null == xs.return || xs.return()
          } finally {
            if (Xs) throw Bs
          }
        }
        return Gs
      }(ss, ds) || Bj(ss, ds) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Bj(ss, ds) {
      if (ss) {
        if ("string" === typeof ss) return Gj(ss, ds);
        var xs = Object.prototype.toString.call(ss).slice(8, -1);
        return "Object" === xs && ss.constructor && (xs = ss.constructor.name), "Map" === xs || "Set" === xs ? Array.from(ss) : "Arguments" === xs || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(xs) ? Gj(ss, ds) : void 0
      }
    }

    function Gj(ss, ds) {
      (null == ds || ds > ss.length) && (ds = ss.length);
      for (var xs = 0, fs = new Array(ds); xs < ds; xs++) fs[xs] = ss[xs];
      return fs
    }

    function Yj(ss, ds) {
      var xs = Object.keys(ss);
      if (Object.getOwnPropertySymbols) {
        var fs = Object.getOwnPropertySymbols(ss);
        ds && (fs = fs.filter((function(ds) {
          return Object.getOwnPropertyDescriptor(ss, ds).enumerable
        }))), xs.push.apply(xs, fs)
      }
      return xs
    }

    function Xj(ss) {
      for (var ds = 1; ds < arguments.length; ds++) {
        var xs = null != arguments[ds] ? arguments[ds] : {};
        ds % 2 ? Yj(Object(xs), !0).forEach((function(ds) {
          rj(ss, ds, xs[ds])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ss, Object.getOwnPropertyDescriptors(xs)) : Yj(Object(xs)).forEach((function(ds) {
          Object.defineProperty(ss, ds, Object.getOwnPropertyDescriptor(xs, ds))
        }))
      }
      return ss
    }

    function rj(ss, ds, xs) {
      return ds in ss ? Object.defineProperty(ss, ds, {
        value: xs,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ss[ds] = xs, ss
    }

    function Ej(ss, ds) {
      if (null == ss) return {};
      var xs, fs, Bs = function(ss, ds) {
        if (null == ss) return {};
        var xs, fs, Bs = {},
          Gs = Object.keys(ss);
        for (fs = 0; fs < Gs.length; fs++) xs = Gs[fs], ds.indexOf(xs) >= 0 || (Bs[xs] = ss[xs]);
        return Bs
      }(ss, ds);
      if (Object.getOwnPropertySymbols) {
        var Gs = Object.getOwnPropertySymbols(ss);
        for (fs = 0; fs < Gs.length; fs++) xs = Gs[fs], ds.indexOf(xs) >= 0 || Object.prototype.propertyIsEnumerable.call(ss, xs) && (Bs[xs] = ss[xs])
      }
      return Bs
    }
    var qj = (0, fs.forwardRef)((function(ss, ds) {
      var xs = ss.children,
        Bs = wj(Ej(ss, sj)),
        Gs = Bs.open,
        Ys = Ej(Bs, jj);
      return (0, fs.useImperativeHandle)(ds, (function() {
        return {
          open: Gs
        }
      }), [Gs]), fs.createElement(fs.Fragment, null, xs(Xj(Xj({}, Ys), {}, {
        open: Gs
      })))
    }));
    qj.displayName = "Dropzone";
    var Nj = {
      disabled: !1,
      getFilesFromEvent: function(ss) {
        return Ys(this, void 0, void 0, (function() {
          return Xs(this, (function(ds) {
            return ws(ss) && ws(ss.dataTransfer) ? [2, Fs(ss.dataTransfer, ss.type)] : function(ss) {
              return ws(ss) && ws(ss.target)
            }(ss) ? [2, Ls(ss)] : Array.isArray(ss) && ss.every((function(ss) {
              return "getFile" in ss && "function" === typeof ss.getFile
            })) ? [2, Vs(ss)] : [2, []]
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
    qj.defaultProps = Nj, qj.propTypes = {
      children: Gs().func,
      accept: Gs().objectOf(Gs().arrayOf(Gs().string)),
      multiple: Gs().bool,
      preventDropOnDocument: Gs().bool,
      noClick: Gs().bool,
      noKeyboard: Gs().bool,
      noDrag: Gs().bool,
      noDragEventsBubbling: Gs().bool,
      minSize: Gs().number,
      maxSize: Gs().number,
      maxFiles: Gs().number,
      disabled: Gs().bool,
      getFilesFromEvent: Gs().func,
      onFileDialogCancel: Gs().func,
      onFileDialogOpen: Gs().func,
      useFsAccessApi: Gs().bool,
      autoFocus: Gs().bool,
      onDragEnter: Gs().func,
      onDragLeave: Gs().func,
      onDragOver: Gs().func,
      onDrop: Gs().func,
      onDropAccepted: Gs().func,
      onDropRejected: Gs().func,
      onError: Gs().func,
      validator: Gs().func
    };
    var Kj = {
      RD: !1,
      isFileDialogActive: !1,
      isDragActive: !1,
      isDragAccept: !1,
      isDragReject: !1,
      acceptedFiles: [],
      fileRejections: []
    };

    function wj() {
      var ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        ds = Xj(Xj({}, Nj), ss),
        xs = ds.accept,
        Bs = ds.disabled,
        Gs = ds.getFilesFromEvent,
        Ys = ds.maxSize,
        Xs = ds.minSize,
        rs = ds.multiple,
        Es = ds.maxFiles,
        qs = ds.onDragEnter,
        Ns = ds.onDragLeave,
        Ks = ds.onDragOver,
        ws = ds.onDrop,
        Ls = ds.onDropAccepted,
        Vs = ds.onDropRejected,
        Fs = ds.onFileDialogCancel,
        is = ds.onFileDialogOpen,
        Os = ds.useFsAccessApi,
        ps = ds.autoFocus,
        us = ds.preventDropOnDocument,
        gs = ds.noClick,
        es = ds.noKeyboard,
        Rs = ds.noDrag,
        Ss = ds.noDragEventsBubbling,
        bs = ds.onError,
        cs = ds.validator,
        Ts = (0, fs.useMemo)((function() {
          return function(ss) {
            if (ks(ss)) return Object.entries(ss).reduce((function(ss, ds) {
              var xs = Us(ds, 2),
                fs = xs[0],
                Bs = xs[1];
              return [].concat(Ws(ss), [fs], Ws(Bs))
            }), []).filter((function(ss) {
              return hs(ss) || Ds(ss)
            })).join(",")
          }(xs)
        }), [xs]),
        ys = (0, fs.useMemo)((function() {
          return function(ss) {
            return ks(ss) ? [{
              description: "Files",
              accept: Object.entries(ss).filter((function(ss) {
                var ds = Us(ss, 2),
                  xs = ds[0],
                  fs = ds[1],
                  Bs = !0;
                return hs(xs) || (console.warn('Skipped "'.concat(xs, '" because it is not a valid MIME type. Check https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types/Common_types for a list of valid MIME types.')), Bs = !1), Array.isArray(fs) && fs.every(Ds) || (console.warn('Skipped "'.concat(xs, '" because an invalid file extension was provided.')), Bs = !1), Bs
              })).reduce((function(ss, ds) {
                var xs = Us(ds, 2),
                  fs = xs[0],
                  Bs = xs[1];
                return Hs(Hs({}, ss), {}, vs({}, fs, Bs))
              }), {})
            }] : ss
          }(xs)
        }), [xs]),
        Zs = (0, fs.useMemo)((function() {
          return "function" === typeof is ? is : Vj
        }), [is]),
        Cs = (0, fs.useMemo)((function() {
          return "function" === typeof Fs ? Fs : Vj
        }), [Fs]),
        As = (0, fs.useRef)(null),
        zs = (0, fs.useRef)(null),
        as = Jj((0, fs.useReducer)(Lj, Kj), 2),
        ls = as[0],
        os = as[1],
        sj = ls.RD,
        jj = ls.isFileDialogActive,
        Bj = (0, fs.useRef)("undefined" !== typeof window && window.isSecureContext && Os && "showOpenFilePicker" in window),
        Gj = function() {
          !Bj.current && jj && setTimeout((function() {
            zs.current && (zs.current.files.length || (os({
              type: "closeDialog"
            }), Cs()))
          }), 300)
        };
      (0, fs.useEffect)((function() {
        return window.addEventListener("focus", Gj, !1),
          function() {
            window.removeEventListener("focus", Gj, !1)
          }
      }), [zs, jj, Cs, Bj]);
      var Yj = (0, fs.useRef)([]),
        qj = function(ss) {
          As.current && As.current.contains(ss.target) || (ss.preventDefault(), Yj.current = [])
        };
      (0, fs.useEffect)((function() {
        return us && (document.addEventListener("dragover", Ms, !1), document.addEventListener("drop", qj, !1)),
          function() {
            us && (document.removeEventListener("dragover", Ms), document.removeEventListener("drop", qj))
          }
      }), [As, us]), (0, fs.useEffect)((function() {
        return !Bs && ps && As.current && As.current.focus(),
          function() {}
      }), [As, ps, Bs]);
      var wj = (0, fs.useCallback)((function(ss) {
          bs ? bs(ss) : console.error(ss)
        }), [bs]),
        Fj = (0, fs.useCallback)((function(ss) {
          ss.preventDefault(), ss.persist(), vj(ss), Yj.current = [].concat(fj(Yj.current), [ss.target]), ns(ss) && Promise.resolve(Gs(ss)).then((function(ds) {
            if (!Ps(ss) || Ss) {
              var xs = ds.length,
                fs = xs > 0 && function(ss) {
                  var ds = ss.files,
                    xs = ss.accept,
                    fs = ss.minSize,
                    Bs = ss.maxSize,
                    Gs = ss.multiple,
                    Ys = ss.maxFiles,
                    Xs = ss.validator;
                  return !(!Gs && ds.length > 1 || Gs && Ys >= 1 && ds.length > Ys) && ds.every((function(ss) {
                    var ds = Us(Is(ss, xs), 1)[0],
                      Gs = Us(Qs(ss, fs, Bs), 1)[0],
                      Ys = Xs ? Xs(ss) : null;
                    return ds && Gs && !Ys
                  }))
                }({
                  files: ds,
                  accept: Ts,
                  minSize: Xs,
                  maxSize: Ys,
                  multiple: rs,
                  maxFiles: Es,
                  validator: cs
                });
              os({
                isDragAccept: fs,
                isDragReject: xs > 0 && !fs,
                isDragActive: !0,
                type: "setDraggedFiles"
              }), qs && qs(ss)
            }
          })).catch((function(ss) {
            return wj(ss)
          }))
        }), [Gs, qs, wj, Ss, Ts, Xs, Ys, rs, Es, cs]),
        ij = (0, fs.useCallback)((function(ss) {
          ss.preventDefault(), ss.persist(), vj(ss);
          var ds = ns(ss);
          if (ds && ss.dataTransfer) try {
            ss.dataTransfer.dropEffect = "copy"
          } catch (xs) {}
          return ds && Ks && Ks(ss), !1
        }), [Ks, Ss]),
        Oj = (0, fs.useCallback)((function(ss) {
          ss.preventDefault(), ss.persist(), vj(ss);
          var ds = Yj.current.filter((function(ss) {
              return As.current && As.current.contains(ss)
            })),
            xs = ds.indexOf(ss.target); - 1 !== xs && ds.splice(xs, 1), Yj.current = ds, ds.length > 0 || (os({
            type: "setDraggedFiles",
            isDragActive: !1,
            isDragAccept: !1,
            isDragReject: !1
          }), ns(ss) && Ns && Ns(ss))
        }), [As, Ns, Ss]),
        pj = (0, fs.useCallback)((function(ss, ds) {
          var xs = [],
            fs = [];
          ss.forEach((function(ss) {
            var ds = Jj(Is(ss, Ts), 2),
              Bs = ds[0],
              Gs = ds[1],
              rs = Jj(Qs(ss, Xs, Ys), 2),
              Es = rs[0],
              qs = rs[1],
              Ns = cs ? cs(ss) : null;
            if (Bs && Es && !Ns) xs.push(ss);
            else {
              var Ks = [Gs, qs];
              Ns && (Ks = Ks.concat(Ns)), fs.push({
                file: ss,
                errors: Ks.filter((function(ss) {
                  return ss
                }))
              })
            }
          })), (!rs && xs.length > 1 || rs && Es >= 1 && xs.length > Es) && (xs.forEach((function(ss) {
            fs.push({
              file: ss,
              errors: [ms]
            })
          })), xs.splice(0)), os({
            acceptedFiles: xs,
            fileRejections: fs,
            type: "setFiles"
          }), ws && ws(xs, fs, ds), fs.length > 0 && Vs && Vs(fs, ds), xs.length > 0 && Ls && Ls(xs, ds)
        }), [os, rs, Ts, Xs, Ys, Es, ws, Ls, Vs, cs]),
        uj = (0, fs.useCallback)((function(ss) {
          ss.preventDefault(), ss.persist(), vj(ss), Yj.current = [], ns(ss) && Promise.resolve(Gs(ss)).then((function(ds) {
            Ps(ss) && !Ss || pj(ds, ss)
          })).catch((function(ss) {
            return wj(ss)
          })), os({
            type: "reset"
          })
        }), [Gs, pj, wj, Ss]),
        gj = (0, fs.useCallback)((function() {
          if (Bj.current) {
            os({
              type: "openDialog"
            }), Zs();
            var ss = {
              multiple: rs,
              types: ys
            };
            window.showOpenFilePicker(ss).then((function(ss) {
              return Gs(ss)
            })).then((function(ss) {
              pj(ss, null), os({
                type: "closeDialog"
              })
            })).catch((function(ss) {
              var ds;
              (ds = ss) instanceof DOMException && ("AbortError" === ds.name || ds.code === ds.ABORT_ERR) ? (Cs(ss), os({
                type: "closeDialog"
              })) : ! function(ss) {
                return ss instanceof DOMException && ("SecurityError" === ss.name || ss.code === ss.SECURITY_ERR)
              }(ss) ? wj(ss) : (Bj.current = !1, zs.current ? (zs.current.value = null, zs.current.click()) : wj(new Error("Cannot open the file picker because the https://developer.mozilla.org/en-US/docs/Web/API/File_System_Access_API is not supported and no <input> was provided.")))
            }))
          } else zs.current && (os({
            type: "openDialog"
          }), Zs(), zs.current.value = null, zs.current.click())
        }), [os, Zs, Cs, Os, pj, wj, ys, rs]),
        ej = (0, fs.useCallback)((function(ss) {
          As.current && As.current.isEqualNode(ss.target) && (" " !== ss.key && "Enter" !== ss.key && 32 !== ss.keyCode && 13 !== ss.keyCode || (ss.preventDefault(), gj()))
        }), [As, gj]),
        Rj = (0, fs.useCallback)((function() {
          os({
            type: "focus"
          })
        }), []),
        Sj = (0, fs.useCallback)((function() {
          os({
            type: "blur"
          })
        }), []),
        bj = (0, fs.useCallback)((function() {
          gs || (! function() {
            var ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window.navigator.userAgent;
            return function(ss) {
              return -1 !== ss.indexOf("MSIE") || -1 !== ss.indexOf("Trident/")
            }(ss) || function(ss) {
              return -1 !== ss.indexOf("Edge/")
            }(ss)
          }() ? gj() : setTimeout(gj, 0))
        }), [gs, gj]),
        Wj = function(ss) {
          return Bs ? null : ss
        },
        cj = function(ss) {
          return es ? null : Wj(ss)
        },
        Hj = function(ss) {
          return Rs ? null : Wj(ss)
        },
        vj = function(ss) {
          Ss && ss.stopPropagation()
        },
        Uj = (0, fs.useMemo)((function() {
          return function() {
            var ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
              ds = ss.refKey,
              xs = void 0 === ds ? "ref" : ds,
              fs = ss.role,
              Gs = ss.onKeyDown,
              Ys = ss.onFocus,
              Xs = ss.onBlur,
              rs = ss.onClick,
              Es = ss.onDragEnter,
              qs = ss.onDragOver,
              Ns = ss.onDragLeave,
              Ks = ss.onDrop,
              ws = Ej(ss, dj);
            return Xj(Xj(rj({
              onKeyDown: cj(ts(Gs, ej)),
              onFocus: cj(ts(Ys, Rj)),
              onBlur: cj(ts(Xs, Sj)),
              onClick: Wj(ts(rs, bj)),
              onDragEnter: Hj(ts(Es, Fj)),
              onDragOver: Hj(ts(qs, ij)),
              onDragLeave: Hj(ts(Ns, Oj)),
              onDrop: Hj(ts(Ks, uj)),
              role: "string" === typeof fs && "" !== fs ? fs : "presentation"
            }, xs, As), Bs || es ? {} : {
              tabIndex: 0
            }), ws)
          }
        }), [As, ej, Rj, Sj, bj, Fj, ij, Oj, uj, es, Rs, Bs]),
        Tj = (0, fs.useCallback)((function(ss) {
          ss.stopPropagation()
        }), []),
        yj = (0, fs.useMemo)((function() {
          return function() {
            var ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
              ds = ss.refKey,
              xs = void 0 === ds ? "ref" : ds,
              fs = ss.onChange,
              Bs = ss.onClick,
              Gs = Ej(ss, xj);
            return Xj(Xj({}, rj({
              accept: Ts,
              multiple: rs,
              type: "file",
              style: {
                display: "none"
              },
              onChange: Wj(ts(fs, uj)),
              onClick: Wj(ts(Bs, Tj)),
              tabIndex: -1
            }, xs, zs)), Gs)
          }
        }), [zs, xs, rs, uj, Bs]);
      return Xj(Xj({}, ls), {}, {
        RD: sj && !Bs,
        getRootProps: Uj,
        getInputProps: yj,
        rootRef: As,
        inputRef: zs,
        open: Wj(gj)
      })
    }

    function Lj(ss, ds) {
      switch (ds.type) {
        case "focus":
          return Xj(Xj({}, ss), {}, {
            RD: !0
          });
        case "blur":
          return Xj(Xj({}, ss), {}, {
            RD: !1
          });
        case "openDialog":
          return Xj(Xj({}, Kj), {}, {
            isFileDialogActive: !0
          });
        case "closeDialog":
          return Xj(Xj({}, ss), {}, {
            isFileDialogActive: !1
          });
        case "setDraggedFiles":
          return Xj(Xj({}, ss), {}, {
            isDragActive: ds.isDragActive,
            isDragAccept: ds.isDragAccept,
            isDragReject: ds.isDragReject
          });
        case "setFiles":
          return Xj(Xj({}, ss), {}, {
            acceptedFiles: ds.acceptedFiles,
            fileRejections: ds.fileRejections
          });
        case "reset":
          return Xj({}, Kj);
        default:
          return ss
      }
    }

    function Vj() {}
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);