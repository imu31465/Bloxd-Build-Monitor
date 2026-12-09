export const id = 135;
export const ids = [135];
export const modules = {
  7311: (tt, pt) => {
    pt.c = function(tt, pt) {
      if (tt && pt) {
        var ht = Array.isArray(pt) ? pt : pt.split(","),
          Lt = tt.name || "",
          Rt = (tt.type || "").toLowerCase(),
          At = Rt.replace(/\/.*$/, "");
        return ht.some((function(tt) {
          var pt = tt.trim().toLowerCase();
          return "." === pt.charAt(0) ? Lt.toLowerCase().endsWith(pt) : pt.endsWith("/*") ? At === pt.replace(/\/.*$/, "") : Rt === pt
        }))
      }
      return !0
    }
  },
  7298: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => rp
    });
    var Lt = ht(64),
      Rt = ht(7300),
      At = ht.n(Rt);

    function bt(tt, pt, ht, Lt) {
      return new(ht || (ht = Promise))((function(Rt, At) {
        function bt(tt) {
          try {
            Gt(Lt.next(tt))
          } catch (pt) {
            At(pt)
          }
        }

        function Ut(tt) {
          try {
            Gt(Lt.throw(tt))
          } catch (pt) {
            At(pt)
          }
        }

        function Gt(tt) {
          var pt;
          tt.done ? Rt(tt.value) : (pt = tt.value, pt instanceof ht ? pt : new ht((function(tt) {
            tt(pt)
          }))).then(bt, Ut)
        }
        Gt((Lt = Lt.apply(tt, pt || [])).next())
      }))
    }

    function Ut(tt, pt) {
      var ht, Lt, Rt, At, bt = {
        label: 0,
        sent: function() {
          if (1 & Rt[0]) throw Rt[1];
          return Rt[1]
        },
        trys: [],
        ops: []
      };
      return At = {
        next: Ut(0),
        throw: Ut(1),
        return: Ut(2)
      }, "function" === typeof Symbol && (At[Symbol.iterator] = function() {
        return this
      }), At;

      function Ut(Ut) {
        return function(Gt) {
          return function(Ut) {
            if (ht) throw new TypeError("Generator is already executing.");
            for (; At && (At = 0, Ut[0] && (bt = 0)), bt;) try {
              if (ht = 1, Lt && (Rt = 2 & Ut[0] ? Lt.return : Ut[0] ? Lt.throw || ((Rt = Lt.return) && Rt.call(Lt), 0) : Lt.next) && !(Rt = Rt.call(Lt, Ut[1])).done) return Rt;
              switch (Lt = 0, Rt && (Ut = [2 & Ut[0], Rt.value]), Ut[0]) {
                case 0:
                case 1:
                  Rt = Ut;
                  break;
                case 4:
                  return bt.label++, {
                    value: Ut[1],
                    done: !1
                  };
                case 5:
                  bt.label++, Lt = Ut[1], Ut = [0];
                  continue;
                case 7:
                  Ut = bt.ops.pop(), bt.trys.pop();
                  continue;
                default:
                  if (!(Rt = (Rt = bt.trys).length > 0 && Rt[Rt.length - 1]) && (6 === Ut[0] || 2 === Ut[0])) {
                    bt = 0;
                    continue
                  }
                  if (3 === Ut[0] && (!Rt || Ut[1] > Rt[0] && Ut[1] < Rt[3])) {
                    bt.label = Ut[1];
                    break
                  }
                  if (6 === Ut[0] && bt.label < Rt[1]) {
                    bt.label = Rt[1], Rt = Ut;
                    break
                  }
                  if (Rt && bt.label < Rt[2]) {
                    bt.label = Rt[2], bt.ops.push(Ut);
                    break
                  }
                  Rt[2] && bt.ops.pop(), bt.trys.pop();
                  continue
              }
              Ut = pt.call(tt, bt)
            } catch (Gt) {
              Ut = [6, Gt], Lt = 0
            } finally {
              ht = Rt = 0
            }
            if (5 & Ut[0]) throw Ut[1];
            return {
              value: Ut[0] ? Ut[1] : void 0,
              done: !0
            }
          }([Ut, Gt])
        }
      }
    }
    Object.create;

    function Gt(tt, pt) {
      var ht = "function" === typeof Symbol && tt[Symbol.iterator];
      if (!ht) return tt;
      var Lt, Rt, At = ht.call(tt),
        bt = [];
      try {
        for (;
          (void 0 === pt || pt-- > 0) && !(Lt = At.next()).done;) bt.push(Lt.value)
      } catch (Ut) {
        Rt = {
          error: Ut
        }
      } finally {
        try {
          Lt && !Lt.done && (ht = At.return) && ht.call(At)
        } finally {
          if (Rt) throw Rt.error
        }
      }
      return bt
    }

    function et(tt, pt, ht) {
      if (ht || 2 === arguments.length)
        for (var Lt, Rt = 0, At = pt.length; Rt < At; Rt++) !Lt && Rt in pt || (Lt || (Lt = Array.prototype.slice.call(pt, 0, Rt)), Lt[Rt] = pt[Rt]);
      return tt.concat(Lt || Array.prototype.slice.call(pt))
    }
    Object.create;
    "function" === typeof SuppressedError && SuppressedError;
    var kt = new Map([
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
      ["Jk", "application/vnd.ms-outlook"]
    ]);

    function mt(tt, pt) {
      var ht = function(tt) {
        var pt = tt.name;
        if (pt && -1 !== pt.lastIndexOf(".") && !tt.type) {
          var ht = pt.split(".").pop().toLowerCase(),
            Lt = kt.get(ht);
          Lt && Object.defineProperty(tt, "type", {
            value: Lt,
            writable: !1,
            configurable: !1,
            enumerable: !0
          })
        }
        return tt
      }(tt);
      if ("string" !== typeof ht.path) {
        var Lt = tt.webkitRelativePath;
        Object.defineProperty(ht, "path", {
          value: "string" === typeof pt ? pt : "string" === typeof Lt && Lt.length > 0 ? Lt : tt.name,
          writable: !1,
          configurable: !1,
          enumerable: !0
        })
      }
      return ht
    }
    var Tt = [".DS_Store", "Thumbs.db"];

    function Ot(tt) {
      return "object" === typeof tt && null !== tt
    }

    function rt(tt) {
      return qt(tt.target.files).map((function(tt) {
        return mt(tt)
      }))
    }

    function ft(tt) {
      return bt(this, void 0, void 0, (function() {
        return Ut(this, (function(pt) {
          switch (pt.label) {
            case 0:
              return [4, Promise.all(tt.map((function(tt) {
                return tt.getFile()
              })))];
            case 1:
              return [2, pt.sent().map((function(tt) {
                return mt(tt)
              }))]
          }
        }))
      }))
    }

    function Kt(tt, pt) {
      return bt(this, void 0, void 0, (function() {
        var ht;
        return Ut(this, (function(Lt) {
          switch (Lt.label) {
            case 0:
              return tt.items ? (ht = qt(tt.items).filter((function(tt) {
                return "file" === tt.kind
              })), "drop" !== pt ? [2, ht] : [4, Promise.all(ht.map(ot))]) : [3, 2];
            case 1:
              return [2, it(It(Lt.sent()))];
            case 2:
              return [2, it(qt(tt.files).map((function(tt) {
                return mt(tt)
              })))]
          }
        }))
      }))
    }

    function it(tt) {
      return tt.filter((function(tt) {
        return -1 === Tt.indexOf(tt.name)
      }))
    }

    function qt(tt) {
      if (null === tt) return [];
      for (var pt = [], ht = 0; ht < tt.length; ht++) {
        var Lt = tt[ht];
        pt.push(Lt)
      }
      return pt
    }

    function ot(tt) {
      if ("function" !== typeof tt.webkitGetAsEntry) return Qt(tt);
      var pt = tt.webkitGetAsEntry();
      return pt && pt.isDirectory ? Bt(pt) : Qt(tt)
    }

    function It(tt) {
      return tt.reduce((function(tt, pt) {
        return et(et([], Gt(tt), !1), Gt(Array.isArray(pt) ? It(pt) : [pt]), !1)
      }), [])
    }

    function Qt(tt) {
      var pt = tt.getAsFile();
      if (!pt) return Promise.reject("".concat(tt, " is not a File"));
      var ht = mt(pt);
      return Promise.resolve(ht)
    }

    function Yt(tt) {
      return bt(this, void 0, void 0, (function() {
        return Ut(this, (function(pt) {
          return [2, tt.isDirectory ? Bt(tt) : Dt(tt)]
        }))
      }))
    }

    function Bt(tt) {
      var pt = tt.createReader();
      return new Promise((function(tt, ht) {
        var Lt = [];
        ! function Rt() {
          var At = this;
          pt.readEntries((function(pt) {
            return bt(At, void 0, void 0, (function() {
              var At, bt, Gt;
              return Ut(this, (function(Ut) {
                switch (Ut.label) {
                  case 0:
                    if (pt.length) return [3, 5];
                    Ut.label = 1;
                  case 1:
                    return Ut.trys.push([1, 3, , 4]), [4, Promise.all(Lt)];
                  case 2:
                    return At = Ut.sent(), tt(At), [3, 4];
                  case 3:
                    return bt = Ut.sent(), ht(bt), [3, 4];
                  case 4:
                    return [3, 6];
                  case 5:
                    Gt = Promise.all(pt.map(Yt)), Lt.push(Gt), Rt(), Ut.label = 6;
                  case 6:
                    return [2]
                }
              }))
            }))
          }), (function(tt) {
            ht(tt)
          }))
        }()
      }))
    }

    function Dt(tt) {
      return bt(this, void 0, void 0, (function() {
        return Ut(this, (function(pt) {
          return [2, new Promise((function(pt, ht) {
            tt.file((function(ht) {
              var Lt = mt(ht, tt.fullPath);
              pt(Lt)
            }), (function(tt) {
              ht(tt)
            }))
          }))]
        }))
      }))
    }
    var Mt = ht(7311);

    function Ct(tt) {
      return function(tt) {
        if (Array.isArray(tt)) return Wt(tt)
      }(tt) || function(tt) {
        if ("undefined" !== typeof Symbol && null != tt[Symbol.iterator] || null != tt["@@iterator"]) return Array.from(tt)
      }(tt) || dt(tt) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function jt(tt, pt) {
      var ht = Object.keys(tt);
      if (Object.getOwnPropertySymbols) {
        var Lt = Object.getOwnPropertySymbols(tt);
        pt && (Lt = Lt.filter((function(pt) {
          return Object.getOwnPropertyDescriptor(tt, pt).enumerable
        }))), ht.push.apply(ht, Lt)
      }
      return ht
    }

    function lt(tt) {
      for (var pt = 1; pt < arguments.length; pt++) {
        var ht = null != arguments[pt] ? arguments[pt] : {};
        pt % 2 ? jt(Object(ht), !0).forEach((function(pt) {
          Xt(tt, pt, ht[pt])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(tt, Object.getOwnPropertyDescriptors(ht)) : jt(Object(ht)).forEach((function(pt) {
          Object.defineProperty(tt, pt, Object.getOwnPropertyDescriptor(ht, pt))
        }))
      }
      return tt
    }

    function Xt(tt, pt, ht) {
      return pt in tt ? Object.defineProperty(tt, pt, {
        value: ht,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : tt[pt] = ht, tt
    }

    function st(tt, pt) {
      return function(tt) {
        if (Array.isArray(tt)) return tt
      }(tt) || function(tt, pt) {
        var ht = null == tt ? null : "undefined" !== typeof Symbol && tt[Symbol.iterator] || tt["@@iterator"];
        if (null == ht) return;
        var Lt, Rt, At = [],
          bt = !0,
          Ut = !1;
        try {
          for (ht = ht.call(tt); !(bt = (Lt = ht.next()).done) && (At.push(Lt.value), !pt || At.length !== pt); bt = !0);
        } catch (Gt) {
          Ut = !0, Rt = Gt
        } finally {
          try {
            bt || null == ht.return || ht.return()
          } finally {
            if (Ut) throw Rt
          }
        }
        return At
      }(tt, pt) || dt(tt, pt) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function dt(tt, pt) {
      if (tt) {
        if ("string" === typeof tt) return Wt(tt, pt);
        var ht = Object.prototype.toString.call(tt).slice(8, -1);
        return "Object" === ht && tt.constructor && (ht = tt.constructor.name), "Map" === ht || "Set" === ht ? Array.from(tt) : "Arguments" === ht || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(ht) ? Wt(tt, pt) : void 0
      }
    }

    function Wt(tt, pt) {
      (null == pt || pt > tt.length) && (pt = tt.length);
      for (var ht = 0, Lt = new Array(pt); ht < pt; ht++) Lt[ht] = tt[ht];
      return Lt
    }
    var ut = "file-invalid-type",
      Pt = "file-too-large",
      gt = "file-too-small",
      Ft = "too-many-files",
      nt = function(tt) {
        tt = Array.isArray(tt) && 1 === tt.length ? tt[0] : tt;
        var pt = Array.isArray(tt) ? "one of ".concat(tt.join(", ")) : tt;
        return {
          code: ut,
          message: "File type must be ".concat(pt)
        }
      },
      vt = function(tt) {
        return {
          code: Pt,
          message: "File is larger than ".concat(tt, " ").concat(1 === tt ? "byte" : "bytes")
        }
      },
      Zt = function(tt) {
        return {
          code: gt,
          message: "File is smaller than ".concat(tt, " ").concat(1 === tt ? "byte" : "bytes")
        }
      },
      yt = {
        code: Ft,
        message: "Too many files"
      };

    function Nt(tt, pt) {
      var ht = "application/x-moz-file" === tt.type || (0, Mt.c)(tt, pt);
      return [ht, ht ? null : nt(pt)]
    }

    function wt(tt, pt, ht) {
      if (xt(tt.size))
        if (xt(pt) && xt(ht)) {
          if (tt.size > ht) return [!1, vt(ht)];
          if (tt.size < pt) return [!1, Zt(pt)]
        } else {
          if (xt(pt) && tt.size < pt) return [!1, Zt(pt)];
          if (xt(ht) && tt.size > ht) return [!1, vt(ht)]
        } return [!0, null]
    }

    function xt(tt) {
      return void 0 !== tt && null !== tt
    }

    function Ht(tt) {
      return "function" === typeof tt.isPropagationStopped ? tt.isPropagationStopped() : "undefined" !== typeof tt.cancelBubble && tt.cancelBubble
    }

    function Vt(tt) {
      return tt.dataTransfer ? Array.prototype.some.call(tt.dataTransfer.types, (function(tt) {
        return "Files" === tt || "application/x-moz-file" === tt
      })) : !!tt.target && !!tt.target.files
    }

    function ct(tt) {
      tt.preventDefault()
    }

    function zt() {
      for (var tt = arguments.length, pt = new Array(tt), ht = 0; ht < tt; ht++) pt[ht] = arguments[ht];
      return function(tt) {
        for (var ht = arguments.length, Lt = new Array(ht > 1 ? ht - 1 : 0), Rt = 1; Rt < ht; Rt++) Lt[Rt - 1] = arguments[Rt];
        return pt.some((function(pt) {
          return !Ht(tt) && pt && pt.apply(void 0, [tt].concat(Lt)), Ht(tt)
        }))
      }
    }

    function Et(tt) {
      return "audio/*" === tt || "video/*" === tt || "image/*" === tt || "text/*" === tt || /\w+\/[-+.\w]+/g.test(tt)
    }

    function St(tt) {
      return /^.*\.[\w]+$/.test(tt)
    }
    var Jt = ["children"],
      tp = ["open"],
      pp = ["refKey", "role", "onKeyDown", "onFocus", "onBlur", "onClick", "onDragEnter", "onDragOver", "onDragLeave", "onDrop"],
      hp = ["refKey", "onChange", "onClick"];

    function Lp(tt) {
      return function(tt) {
        if (Array.isArray(tt)) return bp(tt)
      }(tt) || function(tt) {
        if ("undefined" !== typeof Symbol && null != tt[Symbol.iterator] || null != tt["@@iterator"]) return Array.from(tt)
      }(tt) || Ap(tt) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Rp(tt, pt) {
      return function(tt) {
        if (Array.isArray(tt)) return tt
      }(tt) || function(tt, pt) {
        var ht = null == tt ? null : "undefined" !== typeof Symbol && tt[Symbol.iterator] || tt["@@iterator"];
        if (null == ht) return;
        var Lt, Rt, At = [],
          bt = !0,
          Ut = !1;
        try {
          for (ht = ht.call(tt); !(bt = (Lt = ht.next()).done) && (At.push(Lt.value), !pt || At.length !== pt); bt = !0);
        } catch (Gt) {
          Ut = !0, Rt = Gt
        } finally {
          try {
            bt || null == ht.return || ht.return()
          } finally {
            if (Ut) throw Rt
          }
        }
        return At
      }(tt, pt) || Ap(tt, pt) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Ap(tt, pt) {
      if (tt) {
        if ("string" === typeof tt) return bp(tt, pt);
        var ht = Object.prototype.toString.call(tt).slice(8, -1);
        return "Object" === ht && tt.constructor && (ht = tt.constructor.name), "Map" === ht || "Set" === ht ? Array.from(tt) : "Arguments" === ht || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(ht) ? bp(tt, pt) : void 0
      }
    }

    function bp(tt, pt) {
      (null == pt || pt > tt.length) && (pt = tt.length);
      for (var ht = 0, Lt = new Array(pt); ht < pt; ht++) Lt[ht] = tt[ht];
      return Lt
    }

    function Up(tt, pt) {
      var ht = Object.keys(tt);
      if (Object.getOwnPropertySymbols) {
        var Lt = Object.getOwnPropertySymbols(tt);
        pt && (Lt = Lt.filter((function(pt) {
          return Object.getOwnPropertyDescriptor(tt, pt).enumerable
        }))), ht.push.apply(ht, Lt)
      }
      return ht
    }

    function Gp(tt) {
      for (var pt = 1; pt < arguments.length; pt++) {
        var ht = null != arguments[pt] ? arguments[pt] : {};
        pt % 2 ? Up(Object(ht), !0).forEach((function(pt) {
          ep(tt, pt, ht[pt])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(tt, Object.getOwnPropertyDescriptors(ht)) : Up(Object(ht)).forEach((function(pt) {
          Object.defineProperty(tt, pt, Object.getOwnPropertyDescriptor(ht, pt))
        }))
      }
      return tt
    }

    function ep(tt, pt, ht) {
      return pt in tt ? Object.defineProperty(tt, pt, {
        value: ht,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : tt[pt] = ht, tt
    }

    function kp(tt, pt) {
      if (null == tt) return {};
      var ht, Lt, Rt = function(tt, pt) {
        if (null == tt) return {};
        var ht, Lt, Rt = {},
          At = Object.keys(tt);
        for (Lt = 0; Lt < At.length; Lt++) ht = At[Lt], pt.indexOf(ht) >= 0 || (Rt[ht] = tt[ht]);
        return Rt
      }(tt, pt);
      if (Object.getOwnPropertySymbols) {
        var At = Object.getOwnPropertySymbols(tt);
        for (Lt = 0; Lt < At.length; Lt++) ht = At[Lt], pt.indexOf(ht) >= 0 || Object.prototype.propertyIsEnumerable.call(tt, ht) && (Rt[ht] = tt[ht])
      }
      return Rt
    }
    var mp = (0, Lt.forwardRef)((function(tt, pt) {
      var ht = tt.children,
        Rt = rp(kp(tt, Jt)),
        At = Rt.open,
        bt = kp(Rt, tp);
      return (0, Lt.useImperativeHandle)(pt, (function() {
        return {
          open: At
        }
      }), [At]), Lt.createElement(Lt.Fragment, null, ht(Gp(Gp({}, bt), {}, {
        open: At
      })))
    }));
    mp.displayName = "Dropzone";
    var Tp = {
      disabled: !1,
      getFilesFromEvent: function(tt) {
        return bt(this, void 0, void 0, (function() {
          return Ut(this, (function(pt) {
            return Ot(tt) && Ot(tt.dataTransfer) ? [2, Kt(tt.dataTransfer, tt.type)] : function(tt) {
              return Ot(tt) && Ot(tt.target)
            }(tt) ? [2, rt(tt)] : Array.isArray(tt) && tt.every((function(tt) {
              return "getFile" in tt && "function" === typeof tt.getFile
            })) ? [2, ft(tt)] : [2, []]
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
    mp.defaultProps = Tp, mp.propTypes = {
      children: At().func,
      accept: At().objectOf(At().arrayOf(At().string)),
      multiple: At().bool,
      preventDropOnDocument: At().bool,
      noClick: At().bool,
      noKeyboard: At().bool,
      noDrag: At().bool,
      noDragEventsBubbling: At().bool,
      minSize: At().number,
      maxSize: At().number,
      maxFiles: At().number,
      disabled: At().bool,
      getFilesFromEvent: At().func,
      onFileDialogCancel: At().func,
      onFileDialogOpen: At().func,
      useFsAccessApi: At().bool,
      autoFocus: At().bool,
      onDragEnter: At().func,
      onDragLeave: At().func,
      onDragOver: At().func,
      onDrop: At().func,
      onDropAccepted: At().func,
      onDropRejected: At().func,
      onError: At().func,
      validator: At().func
    };
    var Op = {
      mC: !1,
      isFileDialogActive: !1,
      isDragActive: !1,
      isDragAccept: !1,
      isDragReject: !1,
      acceptedFiles: [],
      fileRejections: []
    };

    function rp() {
      var tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        pt = Gp(Gp({}, Tp), tt),
        ht = pt.accept,
        Rt = pt.disabled,
        At = pt.getFilesFromEvent,
        bt = pt.maxSize,
        Ut = pt.minSize,
        Gt = pt.multiple,
        et = pt.maxFiles,
        kt = pt.onDragEnter,
        mt = pt.onDragLeave,
        Tt = pt.onDragOver,
        Ot = pt.onDrop,
        rt = pt.onDropAccepted,
        ft = pt.onDropRejected,
        Kt = pt.onFileDialogCancel,
        it = pt.onFileDialogOpen,
        qt = pt.useFsAccessApi,
        ot = pt.autoFocus,
        It = pt.preventDropOnDocument,
        Qt = pt.noClick,
        Yt = pt.noKeyboard,
        Bt = pt.noDrag,
        Dt = pt.noDragEventsBubbling,
        Mt = pt.onError,
        jt = pt.validator,
        dt = (0, Lt.useMemo)((function() {
          return function(tt) {
            if (xt(tt)) return Object.entries(tt).reduce((function(tt, pt) {
              var ht = st(pt, 2),
                Lt = ht[0],
                Rt = ht[1];
              return [].concat(Ct(tt), [Lt], Ct(Rt))
            }), []).filter((function(tt) {
              return Et(tt) || St(tt)
            })).join(",")
          }(ht)
        }), [ht]),
        Wt = (0, Lt.useMemo)((function() {
          return function(tt) {
            return xt(tt) ? [{
              description: "Files",
              accept: Object.entries(tt).filter((function(tt) {
                var pt = st(tt, 2),
                  ht = pt[0],
                  Lt = pt[1],
                  Rt = !0;
                return Et(ht) || (console.warn('Skipped "'.concat(ht, '" because it is not a valid MIME type. Check https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types/Common_types for a list of valid MIME types.')), Rt = !1), Array.isArray(Lt) && Lt.every(St) || (console.warn('Skipped "'.concat(ht, '" because an invalid file extension was provided.')), Rt = !1), Rt
              })).reduce((function(tt, pt) {
                var ht = st(pt, 2),
                  Lt = ht[0],
                  Rt = ht[1];
                return lt(lt({}, tt), {}, Xt({}, Lt, Rt))
              }), {})
            }] : tt
          }(ht)
        }), [ht]),
        ut = (0, Lt.useMemo)((function() {
          return "function" === typeof it ? it : Kp
        }), [it]),
        Pt = (0, Lt.useMemo)((function() {
          return "function" === typeof Kt ? Kt : Kp
        }), [Kt]),
        gt = (0, Lt.useRef)(null),
        Ft = (0, Lt.useRef)(null),
        nt = Rp((0, Lt.useReducer)(fp, Op), 2),
        vt = nt[0],
        Zt = nt[1],
        Jt = vt.mC,
        tp = vt.isFileDialogActive,
        Ap = (0, Lt.useRef)("undefined" !== typeof window && window.isSecureContext && qt && "showOpenFilePicker" in window),
        bp = function() {
          !Ap.current && tp && setTimeout((function() {
            Ft.current && (Ft.current.files.length || (Zt({
              type: "closeDialog"
            }), Pt()))
          }), 300)
        };
      (0, Lt.useEffect)((function() {
        return window.addEventListener("focus", bp, !1),
          function() {
            window.removeEventListener("focus", bp, !1)
          }
      }), [Ft, tp, Pt, Ap]);
      var Up = (0, Lt.useRef)([]),
        mp = function(tt) {
          gt.current && gt.current.contains(tt.target) || (tt.preventDefault(), Up.current = [])
        };
      (0, Lt.useEffect)((function() {
        return It && (document.addEventListener("dragover", ct, !1), document.addEventListener("drop", mp, !1)),
          function() {
            It && (document.removeEventListener("dragover", ct), document.removeEventListener("drop", mp))
          }
      }), [gt, It]), (0, Lt.useEffect)((function() {
        return !Rt && ot && gt.current && gt.current.focus(),
          function() {}
      }), [gt, ot, Rt]);
      var rp = (0, Lt.useCallback)((function(tt) {
          Mt ? Mt(tt) : console.error(tt)
        }), [Mt]),
        ip = (0, Lt.useCallback)((function(tt) {
          tt.preventDefault(), tt.persist(), sp(tt), Up.current = [].concat(Lp(Up.current), [tt.target]), Vt(tt) && Promise.resolve(At(tt)).then((function(pt) {
            if (!Ht(tt) || Dt) {
              var ht = pt.length,
                Lt = ht > 0 && function(tt) {
                  var pt = tt.files,
                    ht = tt.accept,
                    Lt = tt.minSize,
                    Rt = tt.maxSize,
                    At = tt.multiple,
                    bt = tt.maxFiles,
                    Ut = tt.validator;
                  return !(!At && pt.length > 1 || At && bt >= 1 && pt.length > bt) && pt.every((function(tt) {
                    var pt = st(Nt(tt, ht), 1)[0],
                      At = st(wt(tt, Lt, Rt), 1)[0],
                      bt = Ut ? Ut(tt) : null;
                    return pt && At && !bt
                  }))
                }({
                  files: pt,
                  accept: dt,
                  minSize: Ut,
                  maxSize: bt,
                  multiple: Gt,
                  maxFiles: et,
                  validator: jt
                });
              Zt({
                isDragAccept: Lt,
                isDragReject: ht > 0 && !Lt,
                isDragActive: !0,
                type: "setDraggedFiles"
              }), kt && kt(tt)
            }
          })).catch((function(tt) {
            return rp(tt)
          }))
        }), [At, kt, rp, Dt, dt, Ut, bt, Gt, et, jt]),
        qp = (0, Lt.useCallback)((function(tt) {
          tt.preventDefault(), tt.persist(), sp(tt);
          var pt = Vt(tt);
          if (pt && tt.dataTransfer) try {
            tt.dataTransfer.dropEffect = "copy"
          } catch (ht) {}
          return pt && Tt && Tt(tt), !1
        }), [Tt, Dt]),
        op = (0, Lt.useCallback)((function(tt) {
          tt.preventDefault(), tt.persist(), sp(tt);
          var pt = Up.current.filter((function(tt) {
              return gt.current && gt.current.contains(tt)
            })),
            ht = pt.indexOf(tt.target); - 1 !== ht && pt.splice(ht, 1), Up.current = pt, pt.length > 0 || (Zt({
            type: "setDraggedFiles",
            isDragActive: !1,
            isDragAccept: !1,
            isDragReject: !1
          }), Vt(tt) && mt && mt(tt))
        }), [gt, mt, Dt]),
        Ip = (0, Lt.useCallback)((function(tt, pt) {
          var ht = [],
            Lt = [];
          tt.forEach((function(tt) {
            var pt = Rp(Nt(tt, dt), 2),
              Rt = pt[0],
              At = pt[1],
              Gt = Rp(wt(tt, Ut, bt), 2),
              et = Gt[0],
              kt = Gt[1],
              mt = jt ? jt(tt) : null;
            if (Rt && et && !mt) ht.push(tt);
            else {
              var Tt = [At, kt];
              mt && (Tt = Tt.concat(mt)), Lt.push({
                file: tt,
                errors: Tt.filter((function(tt) {
                  return tt
                }))
              })
            }
          })), (!Gt && ht.length > 1 || Gt && et >= 1 && ht.length > et) && (ht.forEach((function(tt) {
            Lt.push({
              file: tt,
              errors: [yt]
            })
          })), ht.splice(0)), Zt({
            acceptedFiles: ht,
            fileRejections: Lt,
            type: "setFiles"
          }), Ot && Ot(ht, Lt, pt), Lt.length > 0 && ft && ft(Lt, pt), ht.length > 0 && rt && rt(ht, pt)
        }), [Zt, Gt, dt, Ut, bt, et, Ot, rt, ft, jt]),
        Qp = (0, Lt.useCallback)((function(tt) {
          tt.preventDefault(), tt.persist(), sp(tt), Up.current = [], Vt(tt) && Promise.resolve(At(tt)).then((function(pt) {
            Ht(tt) && !Dt || Ip(pt, tt)
          })).catch((function(tt) {
            return rp(tt)
          })), Zt({
            type: "reset"
          })
        }), [At, Ip, rp, Dt]),
        Yp = (0, Lt.useCallback)((function() {
          if (Ap.current) {
            Zt({
              type: "openDialog"
            }), ut();
            var tt = {
              multiple: Gt,
              types: Wt
            };
            window.showOpenFilePicker(tt).then((function(tt) {
              return At(tt)
            })).then((function(tt) {
              Ip(tt, null), Zt({
                type: "closeDialog"
              })
            })).catch((function(tt) {
              var pt;
              (pt = tt) instanceof DOMException && ("AbortError" === pt.name || pt.code === pt.ABORT_ERR) ? (Pt(tt), Zt({
                type: "closeDialog"
              })) : ! function(tt) {
                return tt instanceof DOMException && ("SecurityError" === tt.name || tt.code === tt.SECURITY_ERR)
              }(tt) ? rp(tt) : (Ap.current = !1, Ft.current ? (Ft.current.value = null, Ft.current.click()) : rp(new Error("Cannot open the file picker because the https://developer.mozilla.org/en-US/docs/Web/API/File_System_Access_API is not supported and no <input> was provided.")))
            }))
          } else Ft.current && (Zt({
            type: "openDialog"
          }), ut(), Ft.current.value = null, Ft.current.click())
        }), [Zt, ut, Pt, qt, Ip, rp, Wt, Gt]),
        Bp = (0, Lt.useCallback)((function(tt) {
          gt.current && gt.current.isEqualNode(tt.target) && (" " !== tt.key && "Enter" !== tt.key && 32 !== tt.keyCode && 13 !== tt.keyCode || (tt.preventDefault(), Yp()))
        }), [gt, Yp]),
        Dp = (0, Lt.useCallback)((function() {
          Zt({
            type: "focus"
          })
        }), []),
        Mp = (0, Lt.useCallback)((function() {
          Zt({
            type: "blur"
          })
        }), []),
        Cp = (0, Lt.useCallback)((function() {
          Qt || (! function() {
            var tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window.navigator.userAgent;
            return function(tt) {
              return -1 !== tt.indexOf("MSIE") || -1 !== tt.indexOf("Trident/")
            }(tt) || function(tt) {
              return -1 !== tt.indexOf("Edge/")
            }(tt)
          }() ? Yp() : setTimeout(Yp, 0))
        }), [Qt, Yp]),
        jp = function(tt) {
          return Rt ? null : tt
        },
        lp = function(tt) {
          return Yt ? null : jp(tt)
        },
        Xp = function(tt) {
          return Bt ? null : jp(tt)
        },
        sp = function(tt) {
          Dt && tt.stopPropagation()
        },
        dp = (0, Lt.useMemo)((function() {
          return function() {
            var tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
              pt = tt.refKey,
              ht = void 0 === pt ? "ref" : pt,
              Lt = tt.role,
              At = tt.onKeyDown,
              bt = tt.onFocus,
              Ut = tt.onBlur,
              Gt = tt.onClick,
              et = tt.onDragEnter,
              kt = tt.onDragOver,
              mt = tt.onDragLeave,
              Tt = tt.onDrop,
              Ot = kp(tt, pp);
            return Gp(Gp(ep({
              onKeyDown: lp(zt(At, Bp)),
              onFocus: lp(zt(bt, Dp)),
              onBlur: lp(zt(Ut, Mp)),
              onClick: jp(zt(Gt, Cp)),
              onDragEnter: Xp(zt(et, ip)),
              onDragOver: Xp(zt(kt, qp)),
              onDragLeave: Xp(zt(mt, op)),
              onDrop: Xp(zt(Tt, Qp)),
              role: "string" === typeof Lt && "" !== Lt ? Lt : "presentation"
            }, ht, gt), Rt || Yt ? {} : {
              tabIndex: 0
            }), Ot)
          }
        }), [gt, Bp, Dp, Mp, Cp, ip, qp, op, Qp, Yt, Bt, Rt]),
        Wp = (0, Lt.useCallback)((function(tt) {
          tt.stopPropagation()
        }), []),
        Pp = (0, Lt.useMemo)((function() {
          return function() {
            var tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
              pt = tt.refKey,
              ht = void 0 === pt ? "ref" : pt,
              Lt = tt.onChange,
              Rt = tt.onClick,
              At = kp(tt, hp);
            return Gp(Gp({}, ep({
              accept: dt,
              multiple: Gt,
              type: "file",
              style: {
                display: "none"
              },
              onChange: jp(zt(Lt, Qp)),
              onClick: jp(zt(Rt, Wp)),
              tabIndex: -1
            }, ht, Ft)), At)
          }
        }), [Ft, ht, Gt, Qp, Rt]);
      return Gp(Gp({}, vt), {}, {
        mC: Jt && !Rt,
        getRootProps: dp,
        getInputProps: Pp,
        rootRef: gt,
        inputRef: Ft,
        open: jp(Yp)
      })
    }

    function fp(tt, pt) {
      switch (pt.type) {
        case "focus":
          return Gp(Gp({}, tt), {}, {
            mC: !0
          });
        case "blur":
          return Gp(Gp({}, tt), {}, {
            mC: !1
          });
        case "openDialog":
          return Gp(Gp({}, Op), {}, {
            isFileDialogActive: !0
          });
        case "closeDialog":
          return Gp(Gp({}, tt), {}, {
            isFileDialogActive: !1
          });
        case "setDraggedFiles":
          return Gp(Gp({}, tt), {}, {
            isDragActive: pt.isDragActive,
            isDragAccept: pt.isDragAccept,
            isDragReject: pt.isDragReject
          });
        case "setFiles":
          return Gp(Gp({}, tt), {}, {
            acceptedFiles: pt.acceptedFiles,
            fileRejections: pt.fileRejections
          });
        case "reset":
          return Gp({}, Op);
        default:
          return tt
      }
    }

    function Kp() {}
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);