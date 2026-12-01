export const id = 126;
export const ids = [126];
export const modules = {
  6240: (rr, Lr) => {
    Lr.d = function(rr, Lr) {
      if (rr && Lr) {
        var tr = Array.isArray(Lr) ? Lr : Lr.split(","),
          pr = rr.name || "",
          sr = (rr.type || "").toLowerCase(),
          Kr = sr.replace(/\/.*$/, "");
        return tr.some((function(rr) {
          var Lr = rr.trim().toLowerCase();
          return "." === Lr.charAt(0) ? pr.toLowerCase().endsWith(Lr) : Lr.endsWith("/*") ? Kr === Lr.replace(/\/.*$/, "") : sr === Lr
        }))
      }
      return !0
    }
  },
  6224: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => qL
    });
    var pr = tr(72),
      sr = tr(6228),
      Kr = tr.n(sr);

    function Cr(rr, Lr, tr, pr) {
      return new(tr || (tr = Promise))((function(sr, Kr) {
        function Cr(rr) {
          try {
            kr(pr.next(rr))
          } catch (Lr) {
            Kr(Lr)
          }
        }

        function br(rr) {
          try {
            kr(pr.throw(rr))
          } catch (Lr) {
            Kr(Lr)
          }
        }

        function kr(rr) {
          var Lr;
          rr.done ? sr(rr.value) : (Lr = rr.value, Lr instanceof tr ? Lr : new tr((function(rr) {
            rr(Lr)
          }))).then(Cr, br)
        }
        kr((pr = pr.apply(rr, Lr || [])).next())
      }))
    }

    function br(rr, Lr) {
      var tr, pr, sr, Kr, Cr = {
        label: 0,
        sent: function() {
          if (1 & sr[0]) throw sr[1];
          return sr[1]
        },
        trys: [],
        ops: []
      };
      return Kr = {
        next: br(0),
        throw: br(1),
        return: br(2)
      }, "function" === typeof Symbol && (Kr[Symbol.iterator] = function() {
        return this
      }), Kr;

      function br(br) {
        return function(kr) {
          return function(br) {
            if (tr) throw new TypeError("Generator is already executing.");
            for (; Kr && (Kr = 0, br[0] && (Cr = 0)), Cr;) try {
              if (tr = 1, pr && (sr = 2 & br[0] ? pr.return : br[0] ? pr.throw || ((sr = pr.return) && sr.call(pr), 0) : pr.next) && !(sr = sr.call(pr, br[1])).done) return sr;
              switch (pr = 0, sr && (br = [2 & br[0], sr.value]), br[0]) {
                case 0:
                case 1:
                  sr = br;
                  break;
                case 4:
                  return Cr.label++, {
                    value: br[1],
                    done: !1
                  };
                case 5:
                  Cr.label++, pr = br[1], br = [0];
                  continue;
                case 7:
                  br = Cr.ops.pop(), Cr.trys.pop();
                  continue;
                default:
                  if (!(sr = (sr = Cr.trys).length > 0 && sr[sr.length - 1]) && (6 === br[0] || 2 === br[0])) {
                    Cr = 0;
                    continue
                  }
                  if (3 === br[0] && (!sr || br[1] > sr[0] && br[1] < sr[3])) {
                    Cr.label = br[1];
                    break
                  }
                  if (6 === br[0] && Cr.label < sr[1]) {
                    Cr.label = sr[1], sr = br;
                    break
                  }
                  if (sr && Cr.label < sr[2]) {
                    Cr.label = sr[2], Cr.ops.push(br);
                    break
                  }
                  sr[2] && Cr.ops.pop(), Cr.trys.pop();
                  continue
              }
              br = Lr.call(rr, Cr)
            } catch (kr) {
              br = [6, kr], pr = 0
            } finally {
              tr = sr = 0
            }
            if (5 & br[0]) throw br[1];
            return {
              value: br[0] ? br[1] : void 0,
              done: !0
            }
          }([br, kr])
        }
      }
    }
    Object.create;

    function kr(rr, Lr) {
      var tr = "function" === typeof Symbol && rr[Symbol.iterator];
      if (!tr) return rr;
      var pr, sr, Kr = tr.call(rr),
        Cr = [];
      try {
        for (;
          (void 0 === Lr || Lr-- > 0) && !(pr = Kr.next()).done;) Cr.push(pr.value)
      } catch (br) {
        sr = {
          error: br
        }
      } finally {
        try {
          pr && !pr.done && (tr = Kr.return) && tr.call(Kr)
        } finally {
          if (sr) throw sr.error
        }
      }
      return Cr
    }

    function Sr(rr, Lr, tr) {
      if (tr || 2 === arguments.length)
        for (var pr, sr = 0, Kr = Lr.length; sr < Kr; sr++) !pr && sr in Lr || (pr || (pr = Array.prototype.slice.call(Lr, 0, sr)), pr[sr] = Lr[sr]);
      return rr.concat(pr || Array.prototype.slice.call(Lr))
    }
    Object.create;
    "function" === typeof SuppressedError && SuppressedError;
    var Rr = new Map([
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
      ["XC", "application/vnd.ms-outlook"]
    ]);

    function Nr(rr, Lr) {
      var tr = function(rr) {
        var Lr = rr.name;
        if (Lr && -1 !== Lr.lastIndexOf(".") && !rr.type) {
          var tr = Lr.split(".").pop().toLowerCase(),
            pr = Rr.get(tr);
          pr && Object.defineProperty(rr, "type", {
            value: pr,
            writable: !1,
            configurable: !1,
            enumerable: !0
          })
        }
        return rr
      }(rr);
      if ("string" !== typeof tr.path) {
        var pr = rr.webkitRelativePath;
        Object.defineProperty(tr, "path", {
          value: "string" === typeof Lr ? Lr : "string" === typeof pr && pr.length > 0 ? pr : rr.name,
          writable: !1,
          configurable: !1,
          enumerable: !0
        })
      }
      return tr
    }
    var yr = [".DS_Store", "Thumbs.db"];

    function qr(rr) {
      return "object" === typeof rr && null !== rr
    }

    function Br(rr) {
      return vr(rr.target.files).map((function(rr) {
        return Nr(rr)
      }))
    }

    function ar(rr) {
      return Cr(this, void 0, void 0, (function() {
        return br(this, (function(Lr) {
          switch (Lr.label) {
            case 0:
              return [4, Promise.all(rr.map((function(rr) {
                return rr.getFile()
              })))];
            case 1:
              return [2, Lr.sent().map((function(rr) {
                return Nr(rr)
              }))]
          }
        }))
      }))
    }

    function er(rr, Lr) {
      return Cr(this, void 0, void 0, (function() {
        var tr;
        return br(this, (function(pr) {
          switch (pr.label) {
            case 0:
              return rr.items ? (tr = vr(rr.items).filter((function(rr) {
                return "file" === rr.kind
              })), "drop" !== Lr ? [2, tr] : [4, Promise.all(tr.map(wr))]) : [3, 2];
            case 1:
              return [2, Zr(xr(pr.sent()))];
            case 2:
              return [2, Zr(vr(rr.files).map((function(rr) {
                return Nr(rr)
              })))]
          }
        }))
      }))
    }

    function Zr(rr) {
      return rr.filter((function(rr) {
        return -1 === yr.indexOf(rr.name)
      }))
    }

    function vr(rr) {
      if (null === rr) return [];
      for (var Lr = [], tr = 0; tr < rr.length; tr++) {
        var pr = rr[tr];
        Lr.push(pr)
      }
      return Lr
    }

    function wr(rr) {
      if ("function" !== typeof rr.webkitGetAsEntry) return jr(rr);
      var Lr = rr.webkitGetAsEntry();
      return Lr && Lr.isDirectory ? cr(Lr) : jr(rr)
    }

    function xr(rr) {
      return rr.reduce((function(rr, Lr) {
        return Sr(Sr([], kr(rr), !1), kr(Array.isArray(Lr) ? xr(Lr) : [Lr]), !1)
      }), [])
    }

    function jr(rr) {
      var Lr = rr.getAsFile();
      if (!Lr) return Promise.reject("".concat(rr, " is not a File"));
      var tr = Nr(Lr);
      return Promise.resolve(tr)
    }

    function gr(rr) {
      return Cr(this, void 0, void 0, (function() {
        return br(this, (function(Lr) {
          return [2, rr.isDirectory ? cr(rr) : lr(rr)]
        }))
      }))
    }

    function cr(rr) {
      var Lr = rr.createReader();
      return new Promise((function(rr, tr) {
        var pr = [];
        ! function sr() {
          var Kr = this;
          Lr.readEntries((function(Lr) {
            return Cr(Kr, void 0, void 0, (function() {
              var Kr, Cr, kr;
              return br(this, (function(br) {
                switch (br.label) {
                  case 0:
                    if (Lr.length) return [3, 5];
                    br.label = 1;
                  case 1:
                    return br.trys.push([1, 3, , 4]), [4, Promise.all(pr)];
                  case 2:
                    return Kr = br.sent(), rr(Kr), [3, 4];
                  case 3:
                    return Cr = br.sent(), tr(Cr), [3, 4];
                  case 4:
                    return [3, 6];
                  case 5:
                    kr = Promise.all(Lr.map(gr)), pr.push(kr), sr(), br.label = 6;
                  case 6:
                    return [2]
                }
              }))
            }))
          }), (function(rr) {
            tr(rr)
          }))
        }()
      }))
    }

    function lr(rr) {
      return Cr(this, void 0, void 0, (function() {
        return br(this, (function(Lr) {
          return [2, new Promise((function(Lr, tr) {
            rr.file((function(tr) {
              var pr = Nr(tr, rr.fullPath);
              Lr(pr)
            }), (function(rr) {
              tr(rr)
            }))
          }))]
        }))
      }))
    }
    var fr = tr(6240);

    function ur(rr) {
      return function(rr) {
        if (Array.isArray(rr)) return nr(rr)
      }(rr) || function(rr) {
        if ("undefined" !== typeof Symbol && null != rr[Symbol.iterator] || null != rr["@@iterator"]) return Array.from(rr)
      }(rr) || ir(rr) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Hr(rr, Lr) {
      var tr = Object.keys(rr);
      if (Object.getOwnPropertySymbols) {
        var pr = Object.getOwnPropertySymbols(rr);
        Lr && (pr = pr.filter((function(Lr) {
          return Object.getOwnPropertyDescriptor(rr, Lr).enumerable
        }))), tr.push.apply(tr, pr)
      }
      return tr
    }

    function Er(rr) {
      for (var Lr = 1; Lr < arguments.length; Lr++) {
        var tr = null != arguments[Lr] ? arguments[Lr] : {};
        Lr % 2 ? Hr(Object(tr), !0).forEach((function(Lr) {
          Yr(rr, Lr, tr[Lr])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(rr, Object.getOwnPropertyDescriptors(tr)) : Hr(Object(tr)).forEach((function(Lr) {
          Object.defineProperty(rr, Lr, Object.getOwnPropertyDescriptor(tr, Lr))
        }))
      }
      return rr
    }

    function Yr(rr, Lr, tr) {
      return Lr in rr ? Object.defineProperty(rr, Lr, {
        value: tr,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : rr[Lr] = tr, rr
    }

    function Fr(rr, Lr) {
      return function(rr) {
        if (Array.isArray(rr)) return rr
      }(rr) || function(rr, Lr) {
        var tr = null == rr ? null : "undefined" !== typeof Symbol && rr[Symbol.iterator] || rr["@@iterator"];
        if (null == tr) return;
        var pr, sr, Kr = [],
          Cr = !0,
          br = !1;
        try {
          for (tr = tr.call(rr); !(Cr = (pr = tr.next()).done) && (Kr.push(pr.value), !Lr || Kr.length !== Lr); Cr = !0);
        } catch (kr) {
          br = !0, sr = kr
        } finally {
          try {
            Cr || null == tr.return || tr.return()
          } finally {
            if (br) throw sr
          }
        }
        return Kr
      }(rr, Lr) || ir(rr, Lr) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function ir(rr, Lr) {
      if (rr) {
        if ("string" === typeof rr) return nr(rr, Lr);
        var tr = Object.prototype.toString.call(rr).slice(8, -1);
        return "Object" === tr && rr.constructor && (tr = rr.constructor.name), "Map" === tr || "Set" === tr ? Array.from(rr) : "Arguments" === tr || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(tr) ? nr(rr, Lr) : void 0
      }
    }

    function nr(rr, Lr) {
      (null == Lr || Lr > rr.length) && (Lr = rr.length);
      for (var tr = 0, pr = new Array(Lr); tr < Lr; tr++) pr[tr] = rr[tr];
      return pr
    }
    var Dr = "file-invalid-type",
      Tr = "file-too-large",
      Jr = "file-too-small",
      Wr = "too-many-files",
      Pr = function(rr) {
        rr = Array.isArray(rr) && 1 === rr.length ? rr[0] : rr;
        var Lr = Array.isArray(rr) ? "one of ".concat(rr.join(", ")) : rr;
        return {
          code: Dr,
          message: "File type must be ".concat(Lr)
        }
      },
      or = function(rr) {
        return {
          code: Tr,
          message: "File is larger than ".concat(rr, " ").concat(1 === rr ? "byte" : "bytes")
        }
      },
      Or = function(rr) {
        return {
          code: Jr,
          message: "File is smaller than ".concat(rr, " ").concat(1 === rr ? "byte" : "bytes")
        }
      },
      Ar = {
        code: Wr,
        message: "Too many files"
      };

    function dr(rr, Lr) {
      var tr = "application/x-moz-file" === rr.type || (0, fr.d)(rr, Lr);
      return [tr, tr ? null : Pr(Lr)]
    }

    function Ir(rr, Lr, tr) {
      if (Xr(rr.size))
        if (Xr(Lr) && Xr(tr)) {
          if (rr.size > tr) return [!1, or(tr)];
          if (rr.size < Lr) return [!1, Or(Lr)]
        } else {
          if (Xr(Lr) && rr.size < Lr) return [!1, Or(Lr)];
          if (Xr(tr) && rr.size > tr) return [!1, or(tr)]
        } return [!0, null]
    }

    function Xr(rr) {
      return void 0 !== rr && null !== rr
    }

    function Mr(rr) {
      return "function" === typeof rr.isPropagationStopped ? rr.isPropagationStopped() : "undefined" !== typeof rr.cancelBubble && rr.cancelBubble
    }

    function hr(rr) {
      return rr.dataTransfer ? Array.prototype.some.call(rr.dataTransfer.types, (function(rr) {
        return "Files" === rr || "application/x-moz-file" === rr
      })) : !!rr.target && !!rr.target.files
    }

    function mr(rr) {
      rr.preventDefault()
    }

    function Gr() {
      for (var rr = arguments.length, Lr = new Array(rr), tr = 0; tr < rr; tr++) Lr[tr] = arguments[tr];
      return function(rr) {
        for (var tr = arguments.length, pr = new Array(tr > 1 ? tr - 1 : 0), sr = 1; sr < tr; sr++) pr[sr - 1] = arguments[sr];
        return Lr.some((function(Lr) {
          return !Mr(rr) && Lr && Lr.apply(void 0, [rr].concat(pr)), Mr(rr)
        }))
      }
    }

    function Qr(rr) {
      return "audio/*" === rr || "video/*" === rr || "image/*" === rr || "text/*" === rr || /\w+\/[-+.\w]+/g.test(rr)
    }

    function Vr(rr) {
      return /^.*\.[\w]+$/.test(rr)
    }
    var zr = ["children"],
      Ur = ["open"],
      rL = ["refKey", "role", "onKeyDown", "onFocus", "onBlur", "onClick", "onDragEnter", "onDragOver", "onDragLeave", "onDrop"],
      LL = ["refKey", "onChange", "onClick"];

    function tL(rr) {
      return function(rr) {
        if (Array.isArray(rr)) return KL(rr)
      }(rr) || function(rr) {
        if ("undefined" !== typeof Symbol && null != rr[Symbol.iterator] || null != rr["@@iterator"]) return Array.from(rr)
      }(rr) || sL(rr) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function pL(rr, Lr) {
      return function(rr) {
        if (Array.isArray(rr)) return rr
      }(rr) || function(rr, Lr) {
        var tr = null == rr ? null : "undefined" !== typeof Symbol && rr[Symbol.iterator] || rr["@@iterator"];
        if (null == tr) return;
        var pr, sr, Kr = [],
          Cr = !0,
          br = !1;
        try {
          for (tr = tr.call(rr); !(Cr = (pr = tr.next()).done) && (Kr.push(pr.value), !Lr || Kr.length !== Lr); Cr = !0);
        } catch (kr) {
          br = !0, sr = kr
        } finally {
          try {
            Cr || null == tr.return || tr.return()
          } finally {
            if (br) throw sr
          }
        }
        return Kr
      }(rr, Lr) || sL(rr, Lr) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function sL(rr, Lr) {
      if (rr) {
        if ("string" === typeof rr) return KL(rr, Lr);
        var tr = Object.prototype.toString.call(rr).slice(8, -1);
        return "Object" === tr && rr.constructor && (tr = rr.constructor.name), "Map" === tr || "Set" === tr ? Array.from(rr) : "Arguments" === tr || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(tr) ? KL(rr, Lr) : void 0
      }
    }

    function KL(rr, Lr) {
      (null == Lr || Lr > rr.length) && (Lr = rr.length);
      for (var tr = 0, pr = new Array(Lr); tr < Lr; tr++) pr[tr] = rr[tr];
      return pr
    }

    function CL(rr, Lr) {
      var tr = Object.keys(rr);
      if (Object.getOwnPropertySymbols) {
        var pr = Object.getOwnPropertySymbols(rr);
        Lr && (pr = pr.filter((function(Lr) {
          return Object.getOwnPropertyDescriptor(rr, Lr).enumerable
        }))), tr.push.apply(tr, pr)
      }
      return tr
    }

    function bL(rr) {
      for (var Lr = 1; Lr < arguments.length; Lr++) {
        var tr = null != arguments[Lr] ? arguments[Lr] : {};
        Lr % 2 ? CL(Object(tr), !0).forEach((function(Lr) {
          kL(rr, Lr, tr[Lr])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(rr, Object.getOwnPropertyDescriptors(tr)) : CL(Object(tr)).forEach((function(Lr) {
          Object.defineProperty(rr, Lr, Object.getOwnPropertyDescriptor(tr, Lr))
        }))
      }
      return rr
    }

    function kL(rr, Lr, tr) {
      return Lr in rr ? Object.defineProperty(rr, Lr, {
        value: tr,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : rr[Lr] = tr, rr
    }

    function SL(rr, Lr) {
      if (null == rr) return {};
      var tr, pr, sr = function(rr, Lr) {
        if (null == rr) return {};
        var tr, pr, sr = {},
          Kr = Object.keys(rr);
        for (pr = 0; pr < Kr.length; pr++) tr = Kr[pr], Lr.indexOf(tr) >= 0 || (sr[tr] = rr[tr]);
        return sr
      }(rr, Lr);
      if (Object.getOwnPropertySymbols) {
        var Kr = Object.getOwnPropertySymbols(rr);
        for (pr = 0; pr < Kr.length; pr++) tr = Kr[pr], Lr.indexOf(tr) >= 0 || Object.prototype.propertyIsEnumerable.call(rr, tr) && (sr[tr] = rr[tr])
      }
      return sr
    }
    var RL = (0, pr.forwardRef)((function(rr, Lr) {
      var tr = rr.children,
        sr = qL(SL(rr, zr)),
        Kr = sr.open,
        Cr = SL(sr, Ur);
      return (0, pr.useImperativeHandle)(Lr, (function() {
        return {
          open: Kr
        }
      }), [Kr]), pr.createElement(pr.Fragment, null, tr(bL(bL({}, Cr), {}, {
        open: Kr
      })))
    }));
    RL.displayName = "Dropzone";
    var NL = {
      disabled: !1,
      getFilesFromEvent: function(rr) {
        return Cr(this, void 0, void 0, (function() {
          return br(this, (function(Lr) {
            return qr(rr) && qr(rr.dataTransfer) ? [2, er(rr.dataTransfer, rr.type)] : function(rr) {
              return qr(rr) && qr(rr.target)
            }(rr) ? [2, Br(rr)] : Array.isArray(rr) && rr.every((function(rr) {
              return "getFile" in rr && "function" === typeof rr.getFile
            })) ? [2, ar(rr)] : [2, []]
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
    RL.defaultProps = NL, RL.propTypes = {
      children: Kr().func,
      accept: Kr().objectOf(Kr().arrayOf(Kr().string)),
      multiple: Kr().bool,
      preventDropOnDocument: Kr().bool,
      noClick: Kr().bool,
      noKeyboard: Kr().bool,
      noDrag: Kr().bool,
      noDragEventsBubbling: Kr().bool,
      minSize: Kr().number,
      maxSize: Kr().number,
      maxFiles: Kr().number,
      disabled: Kr().bool,
      getFilesFromEvent: Kr().func,
      onFileDialogCancel: Kr().func,
      onFileDialogOpen: Kr().func,
      useFsAccessApi: Kr().bool,
      autoFocus: Kr().bool,
      onDragEnter: Kr().func,
      onDragLeave: Kr().func,
      onDragOver: Kr().func,
      onDrop: Kr().func,
      onDropAccepted: Kr().func,
      onDropRejected: Kr().func,
      onError: Kr().func,
      validator: Kr().func
    };
    var yL = {
      DW: !1,
      isFileDialogActive: !1,
      isDragActive: !1,
      isDragAccept: !1,
      isDragReject: !1,
      acceptedFiles: [],
      fileRejections: []
    };

    function qL() {
      var rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        Lr = bL(bL({}, NL), rr),
        tr = Lr.accept,
        sr = Lr.disabled,
        Kr = Lr.getFilesFromEvent,
        Cr = Lr.maxSize,
        br = Lr.minSize,
        kr = Lr.multiple,
        Sr = Lr.maxFiles,
        Rr = Lr.onDragEnter,
        Nr = Lr.onDragLeave,
        yr = Lr.onDragOver,
        qr = Lr.onDrop,
        Br = Lr.onDropAccepted,
        ar = Lr.onDropRejected,
        er = Lr.onFileDialogCancel,
        Zr = Lr.onFileDialogOpen,
        vr = Lr.useFsAccessApi,
        wr = Lr.autoFocus,
        xr = Lr.preventDropOnDocument,
        jr = Lr.noClick,
        gr = Lr.noKeyboard,
        cr = Lr.noDrag,
        lr = Lr.noDragEventsBubbling,
        fr = Lr.onError,
        Hr = Lr.validator,
        ir = (0, pr.useMemo)((function() {
          return function(rr) {
            if (Xr(rr)) return Object.entries(rr).reduce((function(rr, Lr) {
              var tr = Fr(Lr, 2),
                pr = tr[0],
                sr = tr[1];
              return [].concat(ur(rr), [pr], ur(sr))
            }), []).filter((function(rr) {
              return Qr(rr) || Vr(rr)
            })).join(",")
          }(tr)
        }), [tr]),
        nr = (0, pr.useMemo)((function() {
          return function(rr) {
            return Xr(rr) ? [{
              description: "Files",
              accept: Object.entries(rr).filter((function(rr) {
                var Lr = Fr(rr, 2),
                  tr = Lr[0],
                  pr = Lr[1],
                  sr = !0;
                return Qr(tr) || (console.warn('Skipped "'.concat(tr, '" because it is not a valid MIME type. Check https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types/Common_types for a list of valid MIME types.')), sr = !1), Array.isArray(pr) && pr.every(Vr) || (console.warn('Skipped "'.concat(tr, '" because an invalid file extension was provided.')), sr = !1), sr
              })).reduce((function(rr, Lr) {
                var tr = Fr(Lr, 2),
                  pr = tr[0],
                  sr = tr[1];
                return Er(Er({}, rr), {}, Yr({}, pr, sr))
              }), {})
            }] : rr
          }(tr)
        }), [tr]),
        Dr = (0, pr.useMemo)((function() {
          return "function" === typeof Zr ? Zr : aL
        }), [Zr]),
        Tr = (0, pr.useMemo)((function() {
          return "function" === typeof er ? er : aL
        }), [er]),
        Jr = (0, pr.useRef)(null),
        Wr = (0, pr.useRef)(null),
        Pr = pL((0, pr.useReducer)(BL, yL), 2),
        or = Pr[0],
        Or = Pr[1],
        zr = or.DW,
        Ur = or.isFileDialogActive,
        sL = (0, pr.useRef)("undefined" !== typeof window && window.isSecureContext && vr && "showOpenFilePicker" in window),
        KL = function() {
          !sL.current && Ur && setTimeout((function() {
            Wr.current && (Wr.current.files.length || (Or({
              type: "closeDialog"
            }), Tr()))
          }), 300)
        };
      (0, pr.useEffect)((function() {
        return window.addEventListener("focus", KL, !1),
          function() {
            window.removeEventListener("focus", KL, !1)
          }
      }), [Wr, Ur, Tr, sL]);
      var CL = (0, pr.useRef)([]),
        RL = function(rr) {
          Jr.current && Jr.current.contains(rr.target) || (rr.preventDefault(), CL.current = [])
        };
      (0, pr.useEffect)((function() {
        return xr && (document.addEventListener("dragover", mr, !1), document.addEventListener("drop", RL, !1)),
          function() {
            xr && (document.removeEventListener("dragover", mr), document.removeEventListener("drop", RL))
          }
      }), [Jr, xr]), (0, pr.useEffect)((function() {
        return !sr && wr && Jr.current && Jr.current.focus(),
          function() {}
      }), [Jr, wr, sr]);
      var qL = (0, pr.useCallback)((function(rr) {
          fr ? fr(rr) : console.error(rr)
        }), [fr]),
        eL = (0, pr.useCallback)((function(rr) {
          rr.preventDefault(), rr.persist(), YL(rr), CL.current = [].concat(tL(CL.current), [rr.target]), hr(rr) && Promise.resolve(Kr(rr)).then((function(Lr) {
            if (!Mr(rr) || lr) {
              var tr = Lr.length,
                pr = tr > 0 && function(rr) {
                  var Lr = rr.files,
                    tr = rr.accept,
                    pr = rr.minSize,
                    sr = rr.maxSize,
                    Kr = rr.multiple,
                    Cr = rr.maxFiles,
                    br = rr.validator;
                  return !(!Kr && Lr.length > 1 || Kr && Cr >= 1 && Lr.length > Cr) && Lr.every((function(rr) {
                    var Lr = Fr(dr(rr, tr), 1)[0],
                      Kr = Fr(Ir(rr, pr, sr), 1)[0],
                      Cr = br ? br(rr) : null;
                    return Lr && Kr && !Cr
                  }))
                }({
                  files: Lr,
                  accept: ir,
                  minSize: br,
                  maxSize: Cr,
                  multiple: kr,
                  maxFiles: Sr,
                  validator: Hr
                });
              Or({
                isDragAccept: pr,
                isDragReject: tr > 0 && !pr,
                isDragActive: !0,
                type: "setDraggedFiles"
              }), Rr && Rr(rr)
            }
          })).catch((function(rr) {
            return qL(rr)
          }))
        }), [Kr, Rr, qL, lr, ir, br, Cr, kr, Sr, Hr]),
        ZL = (0, pr.useCallback)((function(rr) {
          rr.preventDefault(), rr.persist(), YL(rr);
          var Lr = hr(rr);
          if (Lr && rr.dataTransfer) try {
            rr.dataTransfer.dropEffect = "copy"
          } catch (tr) {}
          return Lr && yr && yr(rr), !1
        }), [yr, lr]),
        vL = (0, pr.useCallback)((function(rr) {
          rr.preventDefault(), rr.persist(), YL(rr);
          var Lr = CL.current.filter((function(rr) {
              return Jr.current && Jr.current.contains(rr)
            })),
            tr = Lr.indexOf(rr.target); - 1 !== tr && Lr.splice(tr, 1), CL.current = Lr, Lr.length > 0 || (Or({
            type: "setDraggedFiles",
            isDragActive: !1,
            isDragAccept: !1,
            isDragReject: !1
          }), hr(rr) && Nr && Nr(rr))
        }), [Jr, Nr, lr]),
        wL = (0, pr.useCallback)((function(rr, Lr) {
          var tr = [],
            pr = [];
          rr.forEach((function(rr) {
            var Lr = pL(dr(rr, ir), 2),
              sr = Lr[0],
              Kr = Lr[1],
              kr = pL(Ir(rr, br, Cr), 2),
              Sr = kr[0],
              Rr = kr[1],
              Nr = Hr ? Hr(rr) : null;
            if (sr && Sr && !Nr) tr.push(rr);
            else {
              var yr = [Kr, Rr];
              Nr && (yr = yr.concat(Nr)), pr.push({
                file: rr,
                errors: yr.filter((function(rr) {
                  return rr
                }))
              })
            }
          })), (!kr && tr.length > 1 || kr && Sr >= 1 && tr.length > Sr) && (tr.forEach((function(rr) {
            pr.push({
              file: rr,
              errors: [Ar]
            })
          })), tr.splice(0)), Or({
            acceptedFiles: tr,
            fileRejections: pr,
            type: "setFiles"
          }), qr && qr(tr, pr, Lr), pr.length > 0 && ar && ar(pr, Lr), tr.length > 0 && Br && Br(tr, Lr)
        }), [Or, kr, ir, br, Cr, Sr, qr, Br, ar, Hr]),
        xL = (0, pr.useCallback)((function(rr) {
          rr.preventDefault(), rr.persist(), YL(rr), CL.current = [], hr(rr) && Promise.resolve(Kr(rr)).then((function(Lr) {
            Mr(rr) && !lr || wL(Lr, rr)
          })).catch((function(rr) {
            return qL(rr)
          })), Or({
            type: "reset"
          })
        }), [Kr, wL, qL, lr]),
        jL = (0, pr.useCallback)((function() {
          if (sL.current) {
            Or({
              type: "openDialog"
            }), Dr();
            var rr = {
              multiple: kr,
              types: nr
            };
            window.showOpenFilePicker(rr).then((function(rr) {
              return Kr(rr)
            })).then((function(rr) {
              wL(rr, null), Or({
                type: "closeDialog"
              })
            })).catch((function(rr) {
              var Lr;
              (Lr = rr) instanceof DOMException && ("AbortError" === Lr.name || Lr.code === Lr.ABORT_ERR) ? (Tr(rr), Or({
                type: "closeDialog"
              })) : ! function(rr) {
                return rr instanceof DOMException && ("SecurityError" === rr.name || rr.code === rr.SECURITY_ERR)
              }(rr) ? qL(rr) : (sL.current = !1, Wr.current ? (Wr.current.value = null, Wr.current.click()) : qL(new Error("Cannot open the file picker because the https://developer.mozilla.org/en-US/docs/Web/API/File_System_Access_API is not supported and no <input> was provided.")))
            }))
          } else Wr.current && (Or({
            type: "openDialog"
          }), Dr(), Wr.current.value = null, Wr.current.click())
        }), [Or, Dr, Tr, vr, wL, qL, nr, kr]),
        gL = (0, pr.useCallback)((function(rr) {
          Jr.current && Jr.current.isEqualNode(rr.target) && (" " !== rr.key && "Enter" !== rr.key && 32 !== rr.keyCode && 13 !== rr.keyCode || (rr.preventDefault(), jL()))
        }), [Jr, jL]),
        cL = (0, pr.useCallback)((function() {
          Or({
            type: "focus"
          })
        }), []),
        lL = (0, pr.useCallback)((function() {
          Or({
            type: "blur"
          })
        }), []),
        fL = (0, pr.useCallback)((function() {
          jr || (! function() {
            var rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window.navigator.userAgent;
            return function(rr) {
              return -1 !== rr.indexOf("MSIE") || -1 !== rr.indexOf("Trident/")
            }(rr) || function(rr) {
              return -1 !== rr.indexOf("Edge/")
            }(rr)
          }() ? jL() : setTimeout(jL, 0))
        }), [jr, jL]),
        uL = function(rr) {
          return sr ? null : rr
        },
        HL = function(rr) {
          return gr ? null : uL(rr)
        },
        EL = function(rr) {
          return cr ? null : uL(rr)
        },
        YL = function(rr) {
          lr && rr.stopPropagation()
        },
        FL = (0, pr.useMemo)((function() {
          return function() {
            var rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
              Lr = rr.refKey,
              tr = void 0 === Lr ? "ref" : Lr,
              pr = rr.role,
              Kr = rr.onKeyDown,
              Cr = rr.onFocus,
              br = rr.onBlur,
              kr = rr.onClick,
              Sr = rr.onDragEnter,
              Rr = rr.onDragOver,
              Nr = rr.onDragLeave,
              yr = rr.onDrop,
              qr = SL(rr, rL);
            return bL(bL(kL({
              onKeyDown: HL(Gr(Kr, gL)),
              onFocus: HL(Gr(Cr, cL)),
              onBlur: HL(Gr(br, lL)),
              onClick: uL(Gr(kr, fL)),
              onDragEnter: EL(Gr(Sr, eL)),
              onDragOver: EL(Gr(Rr, ZL)),
              onDragLeave: EL(Gr(Nr, vL)),
              onDrop: EL(Gr(yr, xL)),
              role: "string" === typeof pr && "" !== pr ? pr : "presentation"
            }, tr, Jr), sr || gr ? {} : {
              tabIndex: 0
            }), qr)
          }
        }), [Jr, gL, cL, lL, fL, eL, ZL, vL, xL, gr, cr, sr]),
        iL = (0, pr.useCallback)((function(rr) {
          rr.stopPropagation()
        }), []),
        nL = (0, pr.useMemo)((function() {
          return function() {
            var rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
              Lr = rr.refKey,
              tr = void 0 === Lr ? "ref" : Lr,
              pr = rr.onChange,
              sr = rr.onClick,
              Kr = SL(rr, LL);
            return bL(bL({}, kL({
              accept: ir,
              multiple: kr,
              type: "file",
              style: {
                display: "none"
              },
              onChange: uL(Gr(pr, xL)),
              onClick: uL(Gr(sr, iL)),
              tabIndex: -1
            }, tr, Wr)), Kr)
          }
        }), [Wr, tr, kr, xL, sr]);
      return bL(bL({}, or), {}, {
        DW: zr && !sr,
        getRootProps: FL,
        getInputProps: nL,
        rootRef: Jr,
        inputRef: Wr,
        open: uL(jL)
      })
    }

    function BL(rr, Lr) {
      switch (Lr.type) {
        case "focus":
          return bL(bL({}, rr), {}, {
            DW: !0
          });
        case "blur":
          return bL(bL({}, rr), {}, {
            DW: !1
          });
        case "openDialog":
          return bL(bL({}, yL), {}, {
            isFileDialogActive: !0
          });
        case "closeDialog":
          return bL(bL({}, rr), {}, {
            isFileDialogActive: !1
          });
        case "setDraggedFiles":
          return bL(bL({}, rr), {}, {
            isDragActive: Lr.isDragActive,
            isDragAccept: Lr.isDragAccept,
            isDragReject: Lr.isDragReject
          });
        case "setFiles":
          return bL(bL({}, rr), {}, {
            acceptedFiles: Lr.acceptedFiles,
            fileRejections: Lr.fileRejections
          });
        case "reset":
          return bL({}, yL);
        default:
          return rr
      }
    }

    function aL() {}
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);