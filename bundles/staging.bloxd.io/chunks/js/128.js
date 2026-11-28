export const id = 128;
export const ids = [128];
export const modules = {
  5913: (tt, jt) => {
    jt.c = function(tt, jt) {
      if (tt && jt) {
        var bt = Array.isArray(jt) ? jt : jt.split(","),
          dt = tt.name || "",
          qt = (tt.type || "").toLowerCase(),
          Kt = qt.replace(/\/.*$/, "");
        return bt.some((function(tt) {
          var jt = tt.trim().toLowerCase();
          return "." === jt.charAt(0) ? dt.toLowerCase().endsWith(jt) : jt.endsWith("/*") ? Kt === jt.replace(/\/.*$/, "") : qt === jt
        }))
      }
      return !0
    }
  },
  5888: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => Ij
    });
    var dt = bt(44),
      qt = bt(5896),
      Kt = bt.n(qt);

    function Wt(tt, jt, bt, dt) {
      return new(bt || (bt = Promise))((function(qt, Kt) {
        function Wt(tt) {
          try {
            Qt(dt.next(tt))
          } catch (jt) {
            Kt(jt)
          }
        }

        function Dt(tt) {
          try {
            Qt(dt.throw(tt))
          } catch (jt) {
            Kt(jt)
          }
        }

        function Qt(tt) {
          var jt;
          tt.done ? qt(tt.value) : (jt = tt.value, jt instanceof bt ? jt : new bt((function(tt) {
            tt(jt)
          }))).then(Wt, Dt)
        }
        Qt((dt = dt.apply(tt, jt || [])).next())
      }))
    }

    function Dt(tt, jt) {
      var bt, dt, qt, Kt, Wt = {
        label: 0,
        sent: function() {
          if (1 & qt[0]) throw qt[1];
          return qt[1]
        },
        trys: [],
        ops: []
      };
      return Kt = {
        next: Dt(0),
        throw: Dt(1),
        return: Dt(2)
      }, "function" === typeof Symbol && (Kt[Symbol.iterator] = function() {
        return this
      }), Kt;

      function Dt(Dt) {
        return function(Qt) {
          return function(Dt) {
            if (bt) throw new TypeError("Generator is already executing.");
            for (; Kt && (Kt = 0, Dt[0] && (Wt = 0)), Wt;) try {
              if (bt = 1, dt && (qt = 2 & Dt[0] ? dt.return : Dt[0] ? dt.throw || ((qt = dt.return) && qt.call(dt), 0) : dt.next) && !(qt = qt.call(dt, Dt[1])).done) return qt;
              switch (dt = 0, qt && (Dt = [2 & Dt[0], qt.value]), Dt[0]) {
                case 0:
                case 1:
                  qt = Dt;
                  break;
                case 4:
                  return Wt.label++, {
                    value: Dt[1],
                    done: !1
                  };
                case 5:
                  Wt.label++, dt = Dt[1], Dt = [0];
                  continue;
                case 7:
                  Dt = Wt.ops.pop(), Wt.trys.pop();
                  continue;
                default:
                  if (!(qt = (qt = Wt.trys).length > 0 && qt[qt.length - 1]) && (6 === Dt[0] || 2 === Dt[0])) {
                    Wt = 0;
                    continue
                  }
                  if (3 === Dt[0] && (!qt || Dt[1] > qt[0] && Dt[1] < qt[3])) {
                    Wt.label = Dt[1];
                    break
                  }
                  if (6 === Dt[0] && Wt.label < qt[1]) {
                    Wt.label = qt[1], qt = Dt;
                    break
                  }
                  if (qt && Wt.label < qt[2]) {
                    Wt.label = qt[2], Wt.ops.push(Dt);
                    break
                  }
                  qt[2] && Wt.ops.pop(), Wt.trys.pop();
                  continue
              }
              Dt = jt.call(tt, Wt)
            } catch (Qt) {
              Dt = [6, Qt], dt = 0
            } finally {
              bt = qt = 0
            }
            if (5 & Dt[0]) throw Dt[1];
            return {
              value: Dt[0] ? Dt[1] : void 0,
              done: !0
            }
          }([Dt, Qt])
        }
      }
    }
    Object.create;

    function Qt(tt, jt) {
      var bt = "function" === typeof Symbol && tt[Symbol.iterator];
      if (!bt) return tt;
      var dt, qt, Kt = bt.call(tt),
        Wt = [];
      try {
        for (;
          (void 0 === jt || jt-- > 0) && !(dt = Kt.next()).done;) Wt.push(dt.value)
      } catch (Dt) {
        qt = {
          error: Dt
        }
      } finally {
        try {
          dt && !dt.done && (bt = Kt.return) && bt.call(Kt)
        } finally {
          if (qt) throw qt.error
        }
      }
      return Wt
    }

    function Ct(tt, jt, bt) {
      if (bt || 2 === arguments.length)
        for (var dt, qt = 0, Kt = jt.length; qt < Kt; qt++) !dt && qt in jt || (dt || (dt = Array.prototype.slice.call(jt, 0, qt)), dt[qt] = jt[qt]);
      return tt.concat(dt || Array.prototype.slice.call(jt))
    }
    Object.create;
    "function" === typeof SuppressedError && SuppressedError;
    var Jt = new Map([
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
      ["VW", "application/vnd.ms-outlook"]
    ]);

    function Vt(tt, jt) {
      var bt = function(tt) {
        var jt = tt.name;
        if (jt && -1 !== jt.lastIndexOf(".") && !tt.type) {
          var bt = jt.split(".").pop().toLowerCase(),
            dt = Jt.get(bt);
          dt && Object.defineProperty(tt, "type", {
            value: dt,
            writable: !1,
            configurable: !1,
            enumerable: !0
          })
        }
        return tt
      }(tt);
      if ("string" !== typeof bt.path) {
        var dt = tt.webkitRelativePath;
        Object.defineProperty(bt, "path", {
          value: "string" === typeof jt ? jt : "string" === typeof dt && dt.length > 0 ? dt : tt.name,
          writable: !1,
          configurable: !1,
          enumerable: !0
        })
      }
      return bt
    }
    var pt = [".DS_Store", "Thumbs.db"];

    function It(tt) {
      return "object" === typeof tt && null !== tt
    }

    function Tt(tt) {
      return it(tt.target.files).map((function(tt) {
        return Vt(tt)
      }))
    }

    function nt(tt) {
      return Wt(this, void 0, void 0, (function() {
        return Dt(this, (function(jt) {
          switch (jt.label) {
            case 0:
              return [4, Promise.all(tt.map((function(tt) {
                return tt.getFile()
              })))];
            case 1:
              return [2, jt.sent().map((function(tt) {
                return Vt(tt)
              }))]
          }
        }))
      }))
    }

    function ot(tt, jt) {
      return Wt(this, void 0, void 0, (function() {
        var bt;
        return Dt(this, (function(dt) {
          switch (dt.label) {
            case 0:
              return tt.items ? (bt = it(tt.items).filter((function(tt) {
                return "file" === tt.kind
              })), "drop" !== jt ? [2, bt] : [4, Promise.all(bt.map(Rt))]) : [3, 2];
            case 1:
              return [2, rt(zt(dt.sent()))];
            case 2:
              return [2, rt(it(tt.files).map((function(tt) {
                return Vt(tt)
              })))]
          }
        }))
      }))
    }

    function rt(tt) {
      return tt.filter((function(tt) {
        return -1 === pt.indexOf(tt.name)
      }))
    }

    function it(tt) {
      if (null === tt) return [];
      for (var jt = [], bt = 0; bt < tt.length; bt++) {
        var dt = tt[bt];
        jt.push(dt)
      }
      return jt
    }

    function Rt(tt) {
      if ("function" !== typeof tt.webkitGetAsEntry) return lt(tt);
      var jt = tt.webkitGetAsEntry();
      return jt && jt.isDirectory ? Yt(jt) : lt(tt)
    }

    function zt(tt) {
      return tt.reduce((function(tt, jt) {
        return Ct(Ct([], Qt(tt), !1), Qt(Array.isArray(jt) ? zt(jt) : [jt]), !1)
      }), [])
    }

    function lt(tt) {
      var jt = tt.getAsFile();
      if (!jt) return Promise.reject("".concat(tt, " is not a File"));
      var bt = Vt(jt);
      return Promise.resolve(bt)
    }

    function Bt(tt) {
      return Wt(this, void 0, void 0, (function() {
        return Dt(this, (function(jt) {
          return [2, tt.isDirectory ? Yt(tt) : Nt(tt)]
        }))
      }))
    }

    function Yt(tt) {
      var jt = tt.createReader();
      return new Promise((function(tt, bt) {
        var dt = [];
        ! function qt() {
          var Kt = this;
          jt.readEntries((function(jt) {
            return Wt(Kt, void 0, void 0, (function() {
              var Kt, Wt, Qt;
              return Dt(this, (function(Dt) {
                switch (Dt.label) {
                  case 0:
                    if (jt.length) return [3, 5];
                    Dt.label = 1;
                  case 1:
                    return Dt.trys.push([1, 3, , 4]), [4, Promise.all(dt)];
                  case 2:
                    return Kt = Dt.sent(), tt(Kt), [3, 4];
                  case 3:
                    return Wt = Dt.sent(), bt(Wt), [3, 4];
                  case 4:
                    return [3, 6];
                  case 5:
                    Qt = Promise.all(jt.map(Bt)), dt.push(Qt), qt(), Dt.label = 6;
                  case 6:
                    return [2]
                }
              }))
            }))
          }), (function(tt) {
            bt(tt)
          }))
        }()
      }))
    }

    function Nt(tt) {
      return Wt(this, void 0, void 0, (function() {
        return Dt(this, (function(jt) {
          return [2, new Promise((function(jt, bt) {
            tt.file((function(bt) {
              var dt = Vt(bt, tt.fullPath);
              jt(dt)
            }), (function(tt) {
              bt(tt)
            }))
          }))]
        }))
      }))
    }
    var vt = bt(5913);

    function Ot(tt) {
      return function(tt) {
        if (Array.isArray(tt)) return mt(tt)
      }(tt) || function(tt) {
        if ("undefined" !== typeof Symbol && null != tt[Symbol.iterator] || null != tt["@@iterator"]) return Array.from(tt)
      }(tt) || st(tt) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function St(tt, jt) {
      var bt = Object.keys(tt);
      if (Object.getOwnPropertySymbols) {
        var dt = Object.getOwnPropertySymbols(tt);
        jt && (dt = dt.filter((function(jt) {
          return Object.getOwnPropertyDescriptor(tt, jt).enumerable
        }))), bt.push.apply(bt, dt)
      }
      return bt
    }

    function Mt(tt) {
      for (var jt = 1; jt < arguments.length; jt++) {
        var bt = null != arguments[jt] ? arguments[jt] : {};
        jt % 2 ? St(Object(bt), !0).forEach((function(jt) {
          Ht(tt, jt, bt[jt])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(tt, Object.getOwnPropertyDescriptors(bt)) : St(Object(bt)).forEach((function(jt) {
          Object.defineProperty(tt, jt, Object.getOwnPropertyDescriptor(bt, jt))
        }))
      }
      return tt
    }

    function Ht(tt, jt, bt) {
      return jt in tt ? Object.defineProperty(tt, jt, {
        value: bt,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : tt[jt] = bt, tt
    }

    function ct(tt, jt) {
      return function(tt) {
        if (Array.isArray(tt)) return tt
      }(tt) || function(tt, jt) {
        var bt = null == tt ? null : "undefined" !== typeof Symbol && tt[Symbol.iterator] || tt["@@iterator"];
        if (null == bt) return;
        var dt, qt, Kt = [],
          Wt = !0,
          Dt = !1;
        try {
          for (bt = bt.call(tt); !(Wt = (dt = bt.next()).done) && (Kt.push(dt.value), !jt || Kt.length !== jt); Wt = !0);
        } catch (Qt) {
          Dt = !0, qt = Qt
        } finally {
          try {
            Wt || null == bt.return || bt.return()
          } finally {
            if (Dt) throw qt
          }
        }
        return Kt
      }(tt, jt) || st(tt, jt) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function st(tt, jt) {
      if (tt) {
        if ("string" === typeof tt) return mt(tt, jt);
        var bt = Object.prototype.toString.call(tt).slice(8, -1);
        return "Object" === bt && tt.constructor && (bt = tt.constructor.name), "Map" === bt || "Set" === bt ? Array.from(tt) : "Arguments" === bt || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(bt) ? mt(tt, jt) : void 0
      }
    }

    function mt(tt, jt) {
      (null == jt || jt > tt.length) && (jt = tt.length);
      for (var bt = 0, dt = new Array(jt); bt < jt; bt++) dt[bt] = tt[bt];
      return dt
    }
    var et = "file-invalid-type",
      Ut = "file-too-large",
      Gt = "file-too-small",
      xt = "too-many-files",
      ht = function(tt) {
        tt = Array.isArray(tt) && 1 === tt.length ? tt[0] : tt;
        var jt = Array.isArray(tt) ? "one of ".concat(tt.join(", ")) : tt;
        return {
          code: et,
          message: "File type must be ".concat(jt)
        }
      },
      Zt = function(tt) {
        return {
          code: Ut,
          message: "File is larger than ".concat(tt, " ").concat(1 === tt ? "byte" : "bytes")
        }
      },
      Pt = function(tt) {
        return {
          code: Gt,
          message: "File is smaller than ".concat(tt, " ").concat(1 === tt ? "byte" : "bytes")
        }
      },
      ut = {
        code: xt,
        message: "Too many files"
      };

    function gt(tt, jt) {
      var bt = "application/x-moz-file" === tt.type || (0, vt.c)(tt, jt);
      return [bt, bt ? null : ht(jt)]
    }

    function Xt(tt, jt, bt) {
      if (Et(tt.size))
        if (Et(jt) && Et(bt)) {
          if (tt.size > bt) return [!1, Zt(bt)];
          if (tt.size < jt) return [!1, Pt(jt)]
        } else {
          if (Et(jt) && tt.size < jt) return [!1, Pt(jt)];
          if (Et(bt) && tt.size > bt) return [!1, Zt(bt)]
        } return [!0, null]
    }

    function Et(tt) {
      return void 0 !== tt && null !== tt
    }

    function Ft(tt) {
      return "function" === typeof tt.isPropagationStopped ? tt.isPropagationStopped() : "undefined" !== typeof tt.cancelBubble && tt.cancelBubble
    }

    function yt(tt) {
      return tt.dataTransfer ? Array.prototype.some.call(tt.dataTransfer.types, (function(tt) {
        return "Files" === tt || "application/x-moz-file" === tt
      })) : !!tt.target && !!tt.target.files
    }

    function Lt(tt) {
      tt.preventDefault()
    }

    function kt() {
      for (var tt = arguments.length, jt = new Array(tt), bt = 0; bt < tt; bt++) jt[bt] = arguments[bt];
      return function(tt) {
        for (var bt = arguments.length, dt = new Array(bt > 1 ? bt - 1 : 0), qt = 1; qt < bt; qt++) dt[qt - 1] = arguments[qt];
        return jt.some((function(jt) {
          return !Ft(tt) && jt && jt.apply(void 0, [tt].concat(dt)), Ft(tt)
        }))
      }
    }

    function ft(tt) {
      return "audio/*" === tt || "video/*" === tt || "image/*" === tt || "text/*" === tt || /\w+\/[-+.\w]+/g.test(tt)
    }

    function wt(tt) {
      return /^.*\.[\w]+$/.test(tt)
    }
    var At = ["children"],
      tj = ["open"],
      jj = ["refKey", "role", "onKeyDown", "onFocus", "onBlur", "onClick", "onDragEnter", "onDragOver", "onDragLeave", "onDrop"],
      bj = ["refKey", "onChange", "onClick"];

    function dj(tt) {
      return function(tt) {
        if (Array.isArray(tt)) return Wj(tt)
      }(tt) || function(tt) {
        if ("undefined" !== typeof Symbol && null != tt[Symbol.iterator] || null != tt["@@iterator"]) return Array.from(tt)
      }(tt) || Kj(tt) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function qj(tt, jt) {
      return function(tt) {
        if (Array.isArray(tt)) return tt
      }(tt) || function(tt, jt) {
        var bt = null == tt ? null : "undefined" !== typeof Symbol && tt[Symbol.iterator] || tt["@@iterator"];
        if (null == bt) return;
        var dt, qt, Kt = [],
          Wt = !0,
          Dt = !1;
        try {
          for (bt = bt.call(tt); !(Wt = (dt = bt.next()).done) && (Kt.push(dt.value), !jt || Kt.length !== jt); Wt = !0);
        } catch (Qt) {
          Dt = !0, qt = Qt
        } finally {
          try {
            Wt || null == bt.return || bt.return()
          } finally {
            if (Dt) throw qt
          }
        }
        return Kt
      }(tt, jt) || Kj(tt, jt) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Kj(tt, jt) {
      if (tt) {
        if ("string" === typeof tt) return Wj(tt, jt);
        var bt = Object.prototype.toString.call(tt).slice(8, -1);
        return "Object" === bt && tt.constructor && (bt = tt.constructor.name), "Map" === bt || "Set" === bt ? Array.from(tt) : "Arguments" === bt || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(bt) ? Wj(tt, jt) : void 0
      }
    }

    function Wj(tt, jt) {
      (null == jt || jt > tt.length) && (jt = tt.length);
      for (var bt = 0, dt = new Array(jt); bt < jt; bt++) dt[bt] = tt[bt];
      return dt
    }

    function Dj(tt, jt) {
      var bt = Object.keys(tt);
      if (Object.getOwnPropertySymbols) {
        var dt = Object.getOwnPropertySymbols(tt);
        jt && (dt = dt.filter((function(jt) {
          return Object.getOwnPropertyDescriptor(tt, jt).enumerable
        }))), bt.push.apply(bt, dt)
      }
      return bt
    }

    function aj(tt) {
      for (var jt = 1; jt < arguments.length; jt++) {
        var bt = null != arguments[jt] ? arguments[jt] : {};
        jt % 2 ? Dj(Object(bt), !0).forEach((function(jt) {
          Qj(tt, jt, bt[jt])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(tt, Object.getOwnPropertyDescriptors(bt)) : Dj(Object(bt)).forEach((function(jt) {
          Object.defineProperty(tt, jt, Object.getOwnPropertyDescriptor(bt, jt))
        }))
      }
      return tt
    }

    function Qj(tt, jt, bt) {
      return jt in tt ? Object.defineProperty(tt, jt, {
        value: bt,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : tt[jt] = bt, tt
    }

    function Cj(tt, jt) {
      if (null == tt) return {};
      var bt, dt, qt = function(tt, jt) {
        if (null == tt) return {};
        var bt, dt, qt = {},
          Kt = Object.keys(tt);
        for (dt = 0; dt < Kt.length; dt++) bt = Kt[dt], jt.indexOf(bt) >= 0 || (qt[bt] = tt[bt]);
        return qt
      }(tt, jt);
      if (Object.getOwnPropertySymbols) {
        var Kt = Object.getOwnPropertySymbols(tt);
        for (dt = 0; dt < Kt.length; dt++) bt = Kt[dt], jt.indexOf(bt) >= 0 || Object.prototype.propertyIsEnumerable.call(tt, bt) && (qt[bt] = tt[bt])
      }
      return qt
    }
    var Jj = (0, dt.forwardRef)((function(tt, jt) {
      var bt = tt.children,
        qt = Ij(Cj(tt, At)),
        Kt = qt.open,
        Wt = Cj(qt, tj);
      return (0, dt.useImperativeHandle)(jt, (function() {
        return {
          open: Kt
        }
      }), [Kt]), dt.createElement(dt.Fragment, null, bt(aj(aj({}, Wt), {}, {
        open: Kt
      })))
    }));
    Jj.displayName = "Dropzone";
    var Vj = {
      disabled: !1,
      getFilesFromEvent: function(tt) {
        return Wt(this, void 0, void 0, (function() {
          return Dt(this, (function(jt) {
            return It(tt) && It(tt.dataTransfer) ? [2, ot(tt.dataTransfer, tt.type)] : function(tt) {
              return It(tt) && It(tt.target)
            }(tt) ? [2, Tt(tt)] : Array.isArray(tt) && tt.every((function(tt) {
              return "getFile" in tt && "function" === typeof tt.getFile
            })) ? [2, nt(tt)] : [2, []]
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
    Jj.defaultProps = Vj, Jj.propTypes = {
      children: Kt().func,
      accept: Kt().objectOf(Kt().arrayOf(Kt().string)),
      multiple: Kt().bool,
      preventDropOnDocument: Kt().bool,
      noClick: Kt().bool,
      noKeyboard: Kt().bool,
      noDrag: Kt().bool,
      noDragEventsBubbling: Kt().bool,
      minSize: Kt().number,
      maxSize: Kt().number,
      maxFiles: Kt().number,
      disabled: Kt().bool,
      getFilesFromEvent: Kt().func,
      onFileDialogCancel: Kt().func,
      onFileDialogOpen: Kt().func,
      useFsAccessApi: Kt().bool,
      autoFocus: Kt().bool,
      onDragEnter: Kt().func,
      onDragLeave: Kt().func,
      onDragOver: Kt().func,
      onDrop: Kt().func,
      onDropAccepted: Kt().func,
      onDropRejected: Kt().func,
      onError: Kt().func,
      validator: Kt().func
    };
    var pj = {
      aG: !1,
      isFileDialogActive: !1,
      isDragActive: !1,
      isDragAccept: !1,
      isDragReject: !1,
      acceptedFiles: [],
      fileRejections: []
    };

    function Ij() {
      var tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        jt = aj(aj({}, Vj), tt),
        bt = jt.accept,
        qt = jt.disabled,
        Kt = jt.getFilesFromEvent,
        Wt = jt.maxSize,
        Dt = jt.minSize,
        Qt = jt.multiple,
        Ct = jt.maxFiles,
        Jt = jt.onDragEnter,
        Vt = jt.onDragLeave,
        pt = jt.onDragOver,
        It = jt.onDrop,
        Tt = jt.onDropAccepted,
        nt = jt.onDropRejected,
        ot = jt.onFileDialogCancel,
        rt = jt.onFileDialogOpen,
        it = jt.useFsAccessApi,
        Rt = jt.autoFocus,
        zt = jt.preventDropOnDocument,
        lt = jt.noClick,
        Bt = jt.noKeyboard,
        Yt = jt.noDrag,
        Nt = jt.noDragEventsBubbling,
        vt = jt.onError,
        St = jt.validator,
        st = (0, dt.useMemo)((function() {
          return function(tt) {
            if (Et(tt)) return Object.entries(tt).reduce((function(tt, jt) {
              var bt = ct(jt, 2),
                dt = bt[0],
                qt = bt[1];
              return [].concat(Ot(tt), [dt], Ot(qt))
            }), []).filter((function(tt) {
              return ft(tt) || wt(tt)
            })).join(",")
          }(bt)
        }), [bt]),
        mt = (0, dt.useMemo)((function() {
          return function(tt) {
            return Et(tt) ? [{
              description: "Files",
              accept: Object.entries(tt).filter((function(tt) {
                var jt = ct(tt, 2),
                  bt = jt[0],
                  dt = jt[1],
                  qt = !0;
                return ft(bt) || (console.warn('Skipped "'.concat(bt, '" because it is not a valid MIME type. Check https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types/Common_types for a list of valid MIME types.')), qt = !1), Array.isArray(dt) && dt.every(wt) || (console.warn('Skipped "'.concat(bt, '" because an invalid file extension was provided.')), qt = !1), qt
              })).reduce((function(tt, jt) {
                var bt = ct(jt, 2),
                  dt = bt[0],
                  qt = bt[1];
                return Mt(Mt({}, tt), {}, Ht({}, dt, qt))
              }), {})
            }] : tt
          }(bt)
        }), [bt]),
        et = (0, dt.useMemo)((function() {
          return "function" === typeof rt ? rt : nj
        }), [rt]),
        Ut = (0, dt.useMemo)((function() {
          return "function" === typeof ot ? ot : nj
        }), [ot]),
        Gt = (0, dt.useRef)(null),
        xt = (0, dt.useRef)(null),
        ht = qj((0, dt.useReducer)(Tj, pj), 2),
        Zt = ht[0],
        Pt = ht[1],
        At = Zt.aG,
        tj = Zt.isFileDialogActive,
        Kj = (0, dt.useRef)("undefined" !== typeof window && window.isSecureContext && it && "showOpenFilePicker" in window),
        Wj = function() {
          !Kj.current && tj && setTimeout((function() {
            xt.current && (xt.current.files.length || (Pt({
              type: "closeDialog"
            }), Ut()))
          }), 300)
        };
      (0, dt.useEffect)((function() {
        return window.addEventListener("focus", Wj, !1),
          function() {
            window.removeEventListener("focus", Wj, !1)
          }
      }), [xt, tj, Ut, Kj]);
      var Dj = (0, dt.useRef)([]),
        Jj = function(tt) {
          Gt.current && Gt.current.contains(tt.target) || (tt.preventDefault(), Dj.current = [])
        };
      (0, dt.useEffect)((function() {
        return zt && (document.addEventListener("dragover", Lt, !1), document.addEventListener("drop", Jj, !1)),
          function() {
            zt && (document.removeEventListener("dragover", Lt), document.removeEventListener("drop", Jj))
          }
      }), [Gt, zt]), (0, dt.useEffect)((function() {
        return !qt && Rt && Gt.current && Gt.current.focus(),
          function() {}
      }), [Gt, Rt, qt]);
      var Ij = (0, dt.useCallback)((function(tt) {
          vt ? vt(tt) : console.error(tt)
        }), [vt]),
        oj = (0, dt.useCallback)((function(tt) {
          tt.preventDefault(), tt.persist(), Hj(tt), Dj.current = [].concat(dj(Dj.current), [tt.target]), yt(tt) && Promise.resolve(Kt(tt)).then((function(jt) {
            if (!Ft(tt) || Nt) {
              var bt = jt.length,
                dt = bt > 0 && function(tt) {
                  var jt = tt.files,
                    bt = tt.accept,
                    dt = tt.minSize,
                    qt = tt.maxSize,
                    Kt = tt.multiple,
                    Wt = tt.maxFiles,
                    Dt = tt.validator;
                  return !(!Kt && jt.length > 1 || Kt && Wt >= 1 && jt.length > Wt) && jt.every((function(tt) {
                    var jt = ct(gt(tt, bt), 1)[0],
                      Kt = ct(Xt(tt, dt, qt), 1)[0],
                      Wt = Dt ? Dt(tt) : null;
                    return jt && Kt && !Wt
                  }))
                }({
                  files: jt,
                  accept: st,
                  minSize: Dt,
                  maxSize: Wt,
                  multiple: Qt,
                  maxFiles: Ct,
                  validator: St
                });
              Pt({
                isDragAccept: dt,
                isDragReject: bt > 0 && !dt,
                isDragActive: !0,
                type: "setDraggedFiles"
              }), Jt && Jt(tt)
            }
          })).catch((function(tt) {
            return Ij(tt)
          }))
        }), [Kt, Jt, Ij, Nt, st, Dt, Wt, Qt, Ct, St]),
        rj = (0, dt.useCallback)((function(tt) {
          tt.preventDefault(), tt.persist(), Hj(tt);
          var jt = yt(tt);
          if (jt && tt.dataTransfer) try {
            tt.dataTransfer.dropEffect = "copy"
          } catch (bt) {}
          return jt && pt && pt(tt), !1
        }), [pt, Nt]),
        ij = (0, dt.useCallback)((function(tt) {
          tt.preventDefault(), tt.persist(), Hj(tt);
          var jt = Dj.current.filter((function(tt) {
              return Gt.current && Gt.current.contains(tt)
            })),
            bt = jt.indexOf(tt.target); - 1 !== bt && jt.splice(bt, 1), Dj.current = jt, jt.length > 0 || (Pt({
            type: "setDraggedFiles",
            isDragActive: !1,
            isDragAccept: !1,
            isDragReject: !1
          }), yt(tt) && Vt && Vt(tt))
        }), [Gt, Vt, Nt]),
        Rj = (0, dt.useCallback)((function(tt, jt) {
          var bt = [],
            dt = [];
          tt.forEach((function(tt) {
            var jt = qj(gt(tt, st), 2),
              qt = jt[0],
              Kt = jt[1],
              Qt = qj(Xt(tt, Dt, Wt), 2),
              Ct = Qt[0],
              Jt = Qt[1],
              Vt = St ? St(tt) : null;
            if (qt && Ct && !Vt) bt.push(tt);
            else {
              var pt = [Kt, Jt];
              Vt && (pt = pt.concat(Vt)), dt.push({
                file: tt,
                errors: pt.filter((function(tt) {
                  return tt
                }))
              })
            }
          })), (!Qt && bt.length > 1 || Qt && Ct >= 1 && bt.length > Ct) && (bt.forEach((function(tt) {
            dt.push({
              file: tt,
              errors: [ut]
            })
          })), bt.splice(0)), Pt({
            acceptedFiles: bt,
            fileRejections: dt,
            type: "setFiles"
          }), It && It(bt, dt, jt), dt.length > 0 && nt && nt(dt, jt), bt.length > 0 && Tt && Tt(bt, jt)
        }), [Pt, Qt, st, Dt, Wt, Ct, It, Tt, nt, St]),
        zj = (0, dt.useCallback)((function(tt) {
          tt.preventDefault(), tt.persist(), Hj(tt), Dj.current = [], yt(tt) && Promise.resolve(Kt(tt)).then((function(jt) {
            Ft(tt) && !Nt || Rj(jt, tt)
          })).catch((function(tt) {
            return Ij(tt)
          })), Pt({
            type: "reset"
          })
        }), [Kt, Rj, Ij, Nt]),
        lj = (0, dt.useCallback)((function() {
          if (Kj.current) {
            Pt({
              type: "openDialog"
            }), et();
            var tt = {
              multiple: Qt,
              types: mt
            };
            window.showOpenFilePicker(tt).then((function(tt) {
              return Kt(tt)
            })).then((function(tt) {
              Rj(tt, null), Pt({
                type: "closeDialog"
              })
            })).catch((function(tt) {
              var jt;
              (jt = tt) instanceof DOMException && ("AbortError" === jt.name || jt.code === jt.ABORT_ERR) ? (Ut(tt), Pt({
                type: "closeDialog"
              })) : ! function(tt) {
                return tt instanceof DOMException && ("SecurityError" === tt.name || tt.code === tt.SECURITY_ERR)
              }(tt) ? Ij(tt) : (Kj.current = !1, xt.current ? (xt.current.value = null, xt.current.click()) : Ij(new Error("Cannot open the file picker because the https://developer.mozilla.org/en-US/docs/Web/API/File_System_Access_API is not supported and no <input> was provided.")))
            }))
          } else xt.current && (Pt({
            type: "openDialog"
          }), et(), xt.current.value = null, xt.current.click())
        }), [Pt, et, Ut, it, Rj, Ij, mt, Qt]),
        Bj = (0, dt.useCallback)((function(tt) {
          Gt.current && Gt.current.isEqualNode(tt.target) && (" " !== tt.key && "Enter" !== tt.key && 32 !== tt.keyCode && 13 !== tt.keyCode || (tt.preventDefault(), lj()))
        }), [Gt, lj]),
        Yj = (0, dt.useCallback)((function() {
          Pt({
            type: "focus"
          })
        }), []),
        Nj = (0, dt.useCallback)((function() {
          Pt({
            type: "blur"
          })
        }), []),
        vj = (0, dt.useCallback)((function() {
          lt || (! function() {
            var tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window.navigator.userAgent;
            return function(tt) {
              return -1 !== tt.indexOf("MSIE") || -1 !== tt.indexOf("Trident/")
            }(tt) || function(tt) {
              return -1 !== tt.indexOf("Edge/")
            }(tt)
          }() ? lj() : setTimeout(lj, 0))
        }), [lt, lj]),
        Oj = function(tt) {
          return qt ? null : tt
        },
        Sj = function(tt) {
          return Bt ? null : Oj(tt)
        },
        Mj = function(tt) {
          return Yt ? null : Oj(tt)
        },
        Hj = function(tt) {
          Nt && tt.stopPropagation()
        },
        cj = (0, dt.useMemo)((function() {
          return function() {
            var tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
              jt = tt.refKey,
              bt = void 0 === jt ? "ref" : jt,
              dt = tt.role,
              Kt = tt.onKeyDown,
              Wt = tt.onFocus,
              Dt = tt.onBlur,
              Qt = tt.onClick,
              Ct = tt.onDragEnter,
              Jt = tt.onDragOver,
              Vt = tt.onDragLeave,
              pt = tt.onDrop,
              It = Cj(tt, jj);
            return aj(aj(Qj({
              onKeyDown: Sj(kt(Kt, Bj)),
              onFocus: Sj(kt(Wt, Yj)),
              onBlur: Sj(kt(Dt, Nj)),
              onClick: Oj(kt(Qt, vj)),
              onDragEnter: Mj(kt(Ct, oj)),
              onDragOver: Mj(kt(Jt, rj)),
              onDragLeave: Mj(kt(Vt, ij)),
              onDrop: Mj(kt(pt, zj)),
              role: "string" === typeof dt && "" !== dt ? dt : "presentation"
            }, bt, Gt), qt || Bt ? {} : {
              tabIndex: 0
            }), It)
          }
        }), [Gt, Bj, Yj, Nj, vj, oj, rj, ij, zj, Bt, Yt, qt]),
        sj = (0, dt.useCallback)((function(tt) {
          tt.stopPropagation()
        }), []),
        mj = (0, dt.useMemo)((function() {
          return function() {
            var tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
              jt = tt.refKey,
              bt = void 0 === jt ? "ref" : jt,
              dt = tt.onChange,
              qt = tt.onClick,
              Kt = Cj(tt, bj);
            return aj(aj({}, Qj({
              accept: st,
              multiple: Qt,
              type: "file",
              style: {
                display: "none"
              },
              onChange: Oj(kt(dt, zj)),
              onClick: Oj(kt(qt, sj)),
              tabIndex: -1
            }, bt, xt)), Kt)
          }
        }), [xt, bt, Qt, zj, qt]);
      return aj(aj({}, Zt), {}, {
        aG: At && !qt,
        getRootProps: cj,
        getInputProps: mj,
        rootRef: Gt,
        inputRef: xt,
        open: Oj(lj)
      })
    }

    function Tj(tt, jt) {
      switch (jt.type) {
        case "focus":
          return aj(aj({}, tt), {}, {
            aG: !0
          });
        case "blur":
          return aj(aj({}, tt), {}, {
            aG: !1
          });
        case "openDialog":
          return aj(aj({}, pj), {}, {
            isFileDialogActive: !0
          });
        case "closeDialog":
          return aj(aj({}, tt), {}, {
            isFileDialogActive: !1
          });
        case "setDraggedFiles":
          return aj(aj({}, tt), {}, {
            isDragActive: jt.isDragActive,
            isDragAccept: jt.isDragAccept,
            isDragReject: jt.isDragReject
          });
        case "setFiles":
          return aj(aj({}, tt), {}, {
            acceptedFiles: jt.acceptedFiles,
            fileRejections: jt.fileRejections
          });
        case "reset":
          return aj({}, pj);
        default:
          return tt
      }
    }

    function nj() {}
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);