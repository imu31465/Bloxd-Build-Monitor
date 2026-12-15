export const id = 145;
export const ids = [145];
export const modules = {
  7453: (OO, yO) => {
    yO.d = function(OO, yO) {
      if (OO && yO) {
        var EO = Array.isArray(yO) ? yO : yO.split(","),
          kO = OO.name || "",
          LO = (OO.type || "").toLowerCase(),
          zO = LO.replace(/\/.*$/, "");
        return EO.some((function(OO) {
          var yO = OO.trim().toLowerCase();
          return "." === yO.charAt(0) ? kO.toLowerCase().endsWith(yO) : yO.endsWith("/*") ? zO === yO.replace(/\/.*$/, "") : LO === yO
        }))
      }
      return !0
    }
  },
  7438: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => ty
    });
    var kO = EO(58),
      LO = EO(7444),
      zO = EO.n(LO);

    function nO(OO, yO, EO, kO) {
      return new(EO || (EO = Promise))((function(LO, zO) {
        function nO(OO) {
          try {
            BO(kO.next(OO))
          } catch (yO) {
            zO(yO)
          }
        }

        function dO(OO) {
          try {
            BO(kO.throw(OO))
          } catch (yO) {
            zO(yO)
          }
        }

        function BO(OO) {
          var yO;
          OO.done ? LO(OO.value) : (yO = OO.value, yO instanceof EO ? yO : new EO((function(OO) {
            OO(yO)
          }))).then(nO, dO)
        }
        BO((kO = kO.apply(OO, yO || [])).next())
      }))
    }

    function dO(OO, yO) {
      var EO, kO, LO, zO, nO = {
        label: 0,
        sent: function() {
          if (1 & LO[0]) throw LO[1];
          return LO[1]
        },
        trys: [],
        ops: []
      };
      return zO = {
        next: dO(0),
        throw: dO(1),
        return: dO(2)
      }, "function" === typeof Symbol && (zO[Symbol.iterator] = function() {
        return this
      }), zO;

      function dO(dO) {
        return function(BO) {
          return function(dO) {
            if (EO) throw new TypeError("Generator is already executing.");
            for (; zO && (zO = 0, dO[0] && (nO = 0)), nO;) try {
              if (EO = 1, kO && (LO = 2 & dO[0] ? kO.return : dO[0] ? kO.throw || ((LO = kO.return) && LO.call(kO), 0) : kO.next) && !(LO = LO.call(kO, dO[1])).done) return LO;
              switch (kO = 0, LO && (dO = [2 & dO[0], LO.value]), dO[0]) {
                case 0:
                case 1:
                  LO = dO;
                  break;
                case 4:
                  return nO.label++, {
                    value: dO[1],
                    done: !1
                  };
                case 5:
                  nO.label++, kO = dO[1], dO = [0];
                  continue;
                case 7:
                  dO = nO.ops.pop(), nO.trys.pop();
                  continue;
                default:
                  if (!(LO = (LO = nO.trys).length > 0 && LO[LO.length - 1]) && (6 === dO[0] || 2 === dO[0])) {
                    nO = 0;
                    continue
                  }
                  if (3 === dO[0] && (!LO || dO[1] > LO[0] && dO[1] < LO[3])) {
                    nO.label = dO[1];
                    break
                  }
                  if (6 === dO[0] && nO.label < LO[1]) {
                    nO.label = LO[1], LO = dO;
                    break
                  }
                  if (LO && nO.label < LO[2]) {
                    nO.label = LO[2], nO.ops.push(dO);
                    break
                  }
                  LO[2] && nO.ops.pop(), nO.trys.pop();
                  continue
              }
              dO = yO.call(OO, nO)
            } catch (BO) {
              dO = [6, BO], kO = 0
            } finally {
              EO = LO = 0
            }
            if (5 & dO[0]) throw dO[1];
            return {
              value: dO[0] ? dO[1] : void 0,
              done: !0
            }
          }([dO, BO])
        }
      }
    }
    Object.create;

    function BO(OO, yO) {
      var EO = "function" === typeof Symbol && OO[Symbol.iterator];
      if (!EO) return OO;
      var kO, LO, zO = EO.call(OO),
        nO = [];
      try {
        for (;
          (void 0 === yO || yO-- > 0) && !(kO = zO.next()).done;) nO.push(kO.value)
      } catch (dO) {
        LO = {
          error: dO
        }
      } finally {
        try {
          kO && !kO.done && (EO = zO.return) && EO.call(zO)
        } finally {
          if (LO) throw LO.error
        }
      }
      return nO
    }

    function HO(OO, yO, EO) {
      if (EO || 2 === arguments.length)
        for (var kO, LO = 0, zO = yO.length; LO < zO; LO++) !kO && LO in yO || (kO || (kO = Array.prototype.slice.call(yO, 0, LO)), kO[LO] = yO[LO]);
      return OO.concat(kO || Array.prototype.slice.call(yO))
    }
    Object.create;
    "function" === typeof SuppressedError && SuppressedError;
    var QO = new Map([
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
      ["Rd", "application/vnd.ms-outlook"]
    ]);

    function hO(OO, yO) {
      var EO = function(OO) {
        var yO = OO.name;
        if (yO && -1 !== yO.lastIndexOf(".") && !OO.type) {
          var EO = yO.split(".").pop().toLowerCase(),
            kO = QO.get(EO);
          kO && Object.defineProperty(OO, "type", {
            value: kO,
            writable: !1,
            configurable: !1,
            enumerable: !0
          })
        }
        return OO
      }(OO);
      if ("string" !== typeof EO.path) {
        var kO = OO.webkitRelativePath;
        Object.defineProperty(EO, "path", {
          value: "string" === typeof yO ? yO : "string" === typeof kO && kO.length > 0 ? kO : OO.name,
          writable: !1,
          configurable: !1,
          enumerable: !0
        })
      }
      return EO
    }
    var VO = [".DS_Store", "Thumbs.db"];

    function tO(OO) {
      return "object" === typeof OO && null !== OO
    }

    function gO(OO) {
      return UO(OO.target.files).map((function(OO) {
        return hO(OO)
      }))
    }

    function wO(OO) {
      return nO(this, void 0, void 0, (function() {
        return dO(this, (function(yO) {
          switch (yO.label) {
            case 0:
              return [4, Promise.all(OO.map((function(OO) {
                return OO.getFile()
              })))];
            case 1:
              return [2, yO.sent().map((function(OO) {
                return hO(OO)
              }))]
          }
        }))
      }))
    }

    function bO(OO, yO) {
      return nO(this, void 0, void 0, (function() {
        var EO;
        return dO(this, (function(kO) {
          switch (kO.label) {
            case 0:
              return OO.items ? (EO = UO(OO.items).filter((function(OO) {
                return "file" === OO.kind
              })), "drop" !== yO ? [2, EO] : [4, Promise.all(EO.map(RO))]) : [3, 2];
            case 1:
              return [2, DO(KO(kO.sent()))];
            case 2:
              return [2, DO(UO(OO.files).map((function(OO) {
                return hO(OO)
              })))]
          }
        }))
      }))
    }

    function DO(OO) {
      return OO.filter((function(OO) {
        return -1 === VO.indexOf(OO.name)
      }))
    }

    function UO(OO) {
      if (null === OO) return [];
      for (var yO = [], EO = 0; EO < OO.length; EO++) {
        var kO = OO[EO];
        yO.push(kO)
      }
      return yO
    }

    function RO(OO) {
      if ("function" !== typeof OO.webkitGetAsEntry) return cO(OO);
      var yO = OO.webkitGetAsEntry();
      return yO && yO.isDirectory ? fO(yO) : cO(OO)
    }

    function KO(OO) {
      return OO.reduce((function(OO, yO) {
        return HO(HO([], BO(OO), !1), BO(Array.isArray(yO) ? KO(yO) : [yO]), !1)
      }), [])
    }

    function cO(OO) {
      var yO = OO.getAsFile();
      if (!yO) return Promise.reject("".concat(OO, " is not a File"));
      var EO = hO(yO);
      return Promise.resolve(EO)
    }

    function FO(OO) {
      return nO(this, void 0, void 0, (function() {
        return dO(this, (function(yO) {
          return [2, OO.isDirectory ? fO(OO) : GO(OO)]
        }))
      }))
    }

    function fO(OO) {
      var yO = OO.createReader();
      return new Promise((function(OO, EO) {
        var kO = [];
        ! function LO() {
          var zO = this;
          yO.readEntries((function(yO) {
            return nO(zO, void 0, void 0, (function() {
              var zO, nO, BO;
              return dO(this, (function(dO) {
                switch (dO.label) {
                  case 0:
                    if (yO.length) return [3, 5];
                    dO.label = 1;
                  case 1:
                    return dO.trys.push([1, 3, , 4]), [4, Promise.all(kO)];
                  case 2:
                    return zO = dO.sent(), OO(zO), [3, 4];
                  case 3:
                    return nO = dO.sent(), EO(nO), [3, 4];
                  case 4:
                    return [3, 6];
                  case 5:
                    BO = Promise.all(yO.map(FO)), kO.push(BO), LO(), dO.label = 6;
                  case 6:
                    return [2]
                }
              }))
            }))
          }), (function(OO) {
            EO(OO)
          }))
        }()
      }))
    }

    function GO(OO) {
      return nO(this, void 0, void 0, (function() {
        return dO(this, (function(yO) {
          return [2, new Promise((function(yO, EO) {
            OO.file((function(EO) {
              var kO = hO(EO, OO.fullPath);
              yO(kO)
            }), (function(OO) {
              EO(OO)
            }))
          }))]
        }))
      }))
    }
    var ZO = EO(7453);

    function vO(OO) {
      return function(OO) {
        if (Array.isArray(OO)) return oO(OO)
      }(OO) || function(OO) {
        if ("undefined" !== typeof Symbol && null != OO[Symbol.iterator] || null != OO["@@iterator"]) return Array.from(OO)
      }(OO) || sO(OO) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function JO(OO, yO) {
      var EO = Object.keys(OO);
      if (Object.getOwnPropertySymbols) {
        var kO = Object.getOwnPropertySymbols(OO);
        yO && (kO = kO.filter((function(yO) {
          return Object.getOwnPropertyDescriptor(OO, yO).enumerable
        }))), EO.push.apply(EO, kO)
      }
      return EO
    }

    function pO(OO) {
      for (var yO = 1; yO < arguments.length; yO++) {
        var EO = null != arguments[yO] ? arguments[yO] : {};
        yO % 2 ? JO(Object(EO), !0).forEach((function(yO) {
          mO(OO, yO, EO[yO])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(OO, Object.getOwnPropertyDescriptors(EO)) : JO(Object(EO)).forEach((function(yO) {
          Object.defineProperty(OO, yO, Object.getOwnPropertyDescriptor(EO, yO))
        }))
      }
      return OO
    }

    function mO(OO, yO, EO) {
      return yO in OO ? Object.defineProperty(OO, yO, {
        value: EO,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : OO[yO] = EO, OO
    }

    function jO(OO, yO) {
      return function(OO) {
        if (Array.isArray(OO)) return OO
      }(OO) || function(OO, yO) {
        var EO = null == OO ? null : "undefined" !== typeof Symbol && OO[Symbol.iterator] || OO["@@iterator"];
        if (null == EO) return;
        var kO, LO, zO = [],
          nO = !0,
          dO = !1;
        try {
          for (EO = EO.call(OO); !(nO = (kO = EO.next()).done) && (zO.push(kO.value), !yO || zO.length !== yO); nO = !0);
        } catch (BO) {
          dO = !0, LO = BO
        } finally {
          try {
            nO || null == EO.return || EO.return()
          } finally {
            if (dO) throw LO
          }
        }
        return zO
      }(OO, yO) || sO(OO, yO) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function sO(OO, yO) {
      if (OO) {
        if ("string" === typeof OO) return oO(OO, yO);
        var EO = Object.prototype.toString.call(OO).slice(8, -1);
        return "Object" === EO && OO.constructor && (EO = OO.constructor.name), "Map" === EO || "Set" === EO ? Array.from(OO) : "Arguments" === EO || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(EO) ? oO(OO, yO) : void 0
      }
    }

    function oO(OO, yO) {
      (null == yO || yO > OO.length) && (yO = OO.length);
      for (var EO = 0, kO = new Array(yO); EO < yO; EO++) kO[EO] = OO[EO];
      return kO
    }
    var iO = "file-invalid-type",
      lO = "file-too-large",
      TO = "file-too-small",
      uO = "too-many-files",
      qO = function(OO) {
        OO = Array.isArray(OO) && 1 === OO.length ? OO[0] : OO;
        var yO = Array.isArray(OO) ? "one of ".concat(OO.join(", ")) : OO;
        return {
          code: iO,
          message: "File type must be ".concat(yO)
        }
      },
      xO = function(OO) {
        return {
          code: lO,
          message: "File is larger than ".concat(OO, " ").concat(1 === OO ? "byte" : "bytes")
        }
      },
      NO = function(OO) {
        return {
          code: TO,
          message: "File is smaller than ".concat(OO, " ").concat(1 === OO ? "byte" : "bytes")
        }
      },
      IO = {
        code: uO,
        message: "Too many files"
      };

    function YO(OO, yO) {
      var EO = "application/x-moz-file" === OO.type || (0, ZO.d)(OO, yO);
      return [EO, EO ? null : qO(yO)]
    }

    function XO(OO, yO, EO) {
      if (aO(OO.size))
        if (aO(yO) && aO(EO)) {
          if (OO.size > EO) return [!1, xO(EO)];
          if (OO.size < yO) return [!1, NO(yO)]
        } else {
          if (aO(yO) && OO.size < yO) return [!1, NO(yO)];
          if (aO(EO) && OO.size > EO) return [!1, xO(EO)]
        } return [!0, null]
    }

    function aO(OO) {
      return void 0 !== OO && null !== OO
    }

    function CO(OO) {
      return "function" === typeof OO.isPropagationStopped ? OO.isPropagationStopped() : "undefined" !== typeof OO.cancelBubble && OO.cancelBubble
    }

    function PO(OO) {
      return OO.dataTransfer ? Array.prototype.some.call(OO.dataTransfer.types, (function(OO) {
        return "Files" === OO || "application/x-moz-file" === OO
      })) : !!OO.target && !!OO.target.files
    }

    function rO(OO) {
      OO.preventDefault()
    }

    function WO() {
      for (var OO = arguments.length, yO = new Array(OO), EO = 0; EO < OO; EO++) yO[EO] = arguments[EO];
      return function(OO) {
        for (var EO = arguments.length, kO = new Array(EO > 1 ? EO - 1 : 0), LO = 1; LO < EO; LO++) kO[LO - 1] = arguments[LO];
        return yO.some((function(yO) {
          return !CO(OO) && yO && yO.apply(void 0, [OO].concat(kO)), CO(OO)
        }))
      }
    }

    function AO(OO) {
      return "audio/*" === OO || "video/*" === OO || "image/*" === OO || "text/*" === OO || /\w+\/[-+.\w]+/g.test(OO)
    }

    function eO(OO) {
      return /^.*\.[\w]+$/.test(OO)
    }
    var SO = ["children"],
      MO = ["open"],
      Oy = ["refKey", "role", "onKeyDown", "onFocus", "onBlur", "onClick", "onDragEnter", "onDragOver", "onDragLeave", "onDrop"],
      yy = ["refKey", "onChange", "onClick"];

    function Ey(OO) {
      return function(OO) {
        if (Array.isArray(OO)) return zy(OO)
      }(OO) || function(OO) {
        if ("undefined" !== typeof Symbol && null != OO[Symbol.iterator] || null != OO["@@iterator"]) return Array.from(OO)
      }(OO) || Ly(OO) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function ky(OO, yO) {
      return function(OO) {
        if (Array.isArray(OO)) return OO
      }(OO) || function(OO, yO) {
        var EO = null == OO ? null : "undefined" !== typeof Symbol && OO[Symbol.iterator] || OO["@@iterator"];
        if (null == EO) return;
        var kO, LO, zO = [],
          nO = !0,
          dO = !1;
        try {
          for (EO = EO.call(OO); !(nO = (kO = EO.next()).done) && (zO.push(kO.value), !yO || zO.length !== yO); nO = !0);
        } catch (BO) {
          dO = !0, LO = BO
        } finally {
          try {
            nO || null == EO.return || EO.return()
          } finally {
            if (dO) throw LO
          }
        }
        return zO
      }(OO, yO) || Ly(OO, yO) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Ly(OO, yO) {
      if (OO) {
        if ("string" === typeof OO) return zy(OO, yO);
        var EO = Object.prototype.toString.call(OO).slice(8, -1);
        return "Object" === EO && OO.constructor && (EO = OO.constructor.name), "Map" === EO || "Set" === EO ? Array.from(OO) : "Arguments" === EO || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(EO) ? zy(OO, yO) : void 0
      }
    }

    function zy(OO, yO) {
      (null == yO || yO > OO.length) && (yO = OO.length);
      for (var EO = 0, kO = new Array(yO); EO < yO; EO++) kO[EO] = OO[EO];
      return kO
    }

    function ny(OO, yO) {
      var EO = Object.keys(OO);
      if (Object.getOwnPropertySymbols) {
        var kO = Object.getOwnPropertySymbols(OO);
        yO && (kO = kO.filter((function(yO) {
          return Object.getOwnPropertyDescriptor(OO, yO).enumerable
        }))), EO.push.apply(EO, kO)
      }
      return EO
    }

    function dy(OO) {
      for (var yO = 1; yO < arguments.length; yO++) {
        var EO = null != arguments[yO] ? arguments[yO] : {};
        yO % 2 ? ny(Object(EO), !0).forEach((function(yO) {
          By(OO, yO, EO[yO])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(OO, Object.getOwnPropertyDescriptors(EO)) : ny(Object(EO)).forEach((function(yO) {
          Object.defineProperty(OO, yO, Object.getOwnPropertyDescriptor(EO, yO))
        }))
      }
      return OO
    }

    function By(OO, yO, EO) {
      return yO in OO ? Object.defineProperty(OO, yO, {
        value: EO,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : OO[yO] = EO, OO
    }

    function Hy(OO, yO) {
      if (null == OO) return {};
      var EO, kO, LO = function(OO, yO) {
        if (null == OO) return {};
        var EO, kO, LO = {},
          zO = Object.keys(OO);
        for (kO = 0; kO < zO.length; kO++) EO = zO[kO], yO.indexOf(EO) >= 0 || (LO[EO] = OO[EO]);
        return LO
      }(OO, yO);
      if (Object.getOwnPropertySymbols) {
        var zO = Object.getOwnPropertySymbols(OO);
        for (kO = 0; kO < zO.length; kO++) EO = zO[kO], yO.indexOf(EO) >= 0 || Object.prototype.propertyIsEnumerable.call(OO, EO) && (LO[EO] = OO[EO])
      }
      return LO
    }
    var Qy = (0, kO.forwardRef)((function(OO, yO) {
      var EO = OO.children,
        LO = ty(Hy(OO, SO)),
        zO = LO.open,
        nO = Hy(LO, MO);
      return (0, kO.useImperativeHandle)(yO, (function() {
        return {
          open: zO
        }
      }), [zO]), kO.createElement(kO.Fragment, null, EO(dy(dy({}, nO), {}, {
        open: zO
      })))
    }));
    Qy.displayName = "Dropzone";
    var hy = {
      disabled: !1,
      getFilesFromEvent: function(OO) {
        return nO(this, void 0, void 0, (function() {
          return dO(this, (function(yO) {
            return tO(OO) && tO(OO.dataTransfer) ? [2, bO(OO.dataTransfer, OO.type)] : function(OO) {
              return tO(OO) && tO(OO.target)
            }(OO) ? [2, gO(OO)] : Array.isArray(OO) && OO.every((function(OO) {
              return "getFile" in OO && "function" === typeof OO.getFile
            })) ? [2, wO(OO)] : [2, []]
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
    Qy.defaultProps = hy, Qy.propTypes = {
      children: zO().func,
      accept: zO().objectOf(zO().arrayOf(zO().string)),
      multiple: zO().bool,
      preventDropOnDocument: zO().bool,
      noClick: zO().bool,
      noKeyboard: zO().bool,
      noDrag: zO().bool,
      noDragEventsBubbling: zO().bool,
      minSize: zO().number,
      maxSize: zO().number,
      maxFiles: zO().number,
      disabled: zO().bool,
      getFilesFromEvent: zO().func,
      onFileDialogCancel: zO().func,
      onFileDialogOpen: zO().func,
      useFsAccessApi: zO().bool,
      autoFocus: zO().bool,
      onDragEnter: zO().func,
      onDragLeave: zO().func,
      onDragOver: zO().func,
      onDrop: zO().func,
      onDropAccepted: zO().func,
      onDropRejected: zO().func,
      onError: zO().func,
      validator: zO().func
    };
    var Vy = {
      iG: !1,
      isFileDialogActive: !1,
      isDragActive: !1,
      isDragAccept: !1,
      isDragReject: !1,
      acceptedFiles: [],
      fileRejections: []
    };

    function ty() {
      var OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        yO = dy(dy({}, hy), OO),
        EO = yO.accept,
        LO = yO.disabled,
        zO = yO.getFilesFromEvent,
        nO = yO.maxSize,
        dO = yO.minSize,
        BO = yO.multiple,
        HO = yO.maxFiles,
        QO = yO.onDragEnter,
        hO = yO.onDragLeave,
        VO = yO.onDragOver,
        tO = yO.onDrop,
        gO = yO.onDropAccepted,
        wO = yO.onDropRejected,
        bO = yO.onFileDialogCancel,
        DO = yO.onFileDialogOpen,
        UO = yO.useFsAccessApi,
        RO = yO.autoFocus,
        KO = yO.preventDropOnDocument,
        cO = yO.noClick,
        FO = yO.noKeyboard,
        fO = yO.noDrag,
        GO = yO.noDragEventsBubbling,
        ZO = yO.onError,
        JO = yO.validator,
        sO = (0, kO.useMemo)((function() {
          return function(OO) {
            if (aO(OO)) return Object.entries(OO).reduce((function(OO, yO) {
              var EO = jO(yO, 2),
                kO = EO[0],
                LO = EO[1];
              return [].concat(vO(OO), [kO], vO(LO))
            }), []).filter((function(OO) {
              return AO(OO) || eO(OO)
            })).join(",")
          }(EO)
        }), [EO]),
        oO = (0, kO.useMemo)((function() {
          return function(OO) {
            return aO(OO) ? [{
              description: "Files",
              accept: Object.entries(OO).filter((function(OO) {
                var yO = jO(OO, 2),
                  EO = yO[0],
                  kO = yO[1],
                  LO = !0;
                return AO(EO) || (console.warn('Skipped "'.concat(EO, '" because it is not a valid MIME type. Check https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types/Common_types for a list of valid MIME types.')), LO = !1), Array.isArray(kO) && kO.every(eO) || (console.warn('Skipped "'.concat(EO, '" because an invalid file extension was provided.')), LO = !1), LO
              })).reduce((function(OO, yO) {
                var EO = jO(yO, 2),
                  kO = EO[0],
                  LO = EO[1];
                return pO(pO({}, OO), {}, mO({}, kO, LO))
              }), {})
            }] : OO
          }(EO)
        }), [EO]),
        iO = (0, kO.useMemo)((function() {
          return "function" === typeof DO ? DO : wy
        }), [DO]),
        lO = (0, kO.useMemo)((function() {
          return "function" === typeof bO ? bO : wy
        }), [bO]),
        TO = (0, kO.useRef)(null),
        uO = (0, kO.useRef)(null),
        qO = ky((0, kO.useReducer)(gy, Vy), 2),
        xO = qO[0],
        NO = qO[1],
        SO = xO.iG,
        MO = xO.isFileDialogActive,
        Ly = (0, kO.useRef)("undefined" !== typeof window && window.isSecureContext && UO && "showOpenFilePicker" in window),
        zy = function() {
          !Ly.current && MO && setTimeout((function() {
            uO.current && (uO.current.files.length || (NO({
              type: "closeDialog"
            }), lO()))
          }), 300)
        };
      (0, kO.useEffect)((function() {
        return window.addEventListener("focus", zy, !1),
          function() {
            window.removeEventListener("focus", zy, !1)
          }
      }), [uO, MO, lO, Ly]);
      var ny = (0, kO.useRef)([]),
        Qy = function(OO) {
          TO.current && TO.current.contains(OO.target) || (OO.preventDefault(), ny.current = [])
        };
      (0, kO.useEffect)((function() {
        return KO && (document.addEventListener("dragover", rO, !1), document.addEventListener("drop", Qy, !1)),
          function() {
            KO && (document.removeEventListener("dragover", rO), document.removeEventListener("drop", Qy))
          }
      }), [TO, KO]), (0, kO.useEffect)((function() {
        return !LO && RO && TO.current && TO.current.focus(),
          function() {}
      }), [TO, RO, LO]);
      var ty = (0, kO.useCallback)((function(OO) {
          ZO ? ZO(OO) : console.error(OO)
        }), [ZO]),
        by = (0, kO.useCallback)((function(OO) {
          OO.preventDefault(), OO.persist(), my(OO), ny.current = [].concat(Ey(ny.current), [OO.target]), PO(OO) && Promise.resolve(zO(OO)).then((function(yO) {
            if (!CO(OO) || GO) {
              var EO = yO.length,
                kO = EO > 0 && function(OO) {
                  var yO = OO.files,
                    EO = OO.accept,
                    kO = OO.minSize,
                    LO = OO.maxSize,
                    zO = OO.multiple,
                    nO = OO.maxFiles,
                    dO = OO.validator;
                  return !(!zO && yO.length > 1 || zO && nO >= 1 && yO.length > nO) && yO.every((function(OO) {
                    var yO = jO(YO(OO, EO), 1)[0],
                      zO = jO(XO(OO, kO, LO), 1)[0],
                      nO = dO ? dO(OO) : null;
                    return yO && zO && !nO
                  }))
                }({
                  files: yO,
                  accept: sO,
                  minSize: dO,
                  maxSize: nO,
                  multiple: BO,
                  maxFiles: HO,
                  validator: JO
                });
              NO({
                isDragAccept: kO,
                isDragReject: EO > 0 && !kO,
                isDragActive: !0,
                type: "setDraggedFiles"
              }), QO && QO(OO)
            }
          })).catch((function(OO) {
            return ty(OO)
          }))
        }), [zO, QO, ty, GO, sO, dO, nO, BO, HO, JO]),
        Dy = (0, kO.useCallback)((function(OO) {
          OO.preventDefault(), OO.persist(), my(OO);
          var yO = PO(OO);
          if (yO && OO.dataTransfer) try {
            OO.dataTransfer.dropEffect = "copy"
          } catch (EO) {}
          return yO && VO && VO(OO), !1
        }), [VO, GO]),
        Uy = (0, kO.useCallback)((function(OO) {
          OO.preventDefault(), OO.persist(), my(OO);
          var yO = ny.current.filter((function(OO) {
              return TO.current && TO.current.contains(OO)
            })),
            EO = yO.indexOf(OO.target); - 1 !== EO && yO.splice(EO, 1), ny.current = yO, yO.length > 0 || (NO({
            type: "setDraggedFiles",
            isDragActive: !1,
            isDragAccept: !1,
            isDragReject: !1
          }), PO(OO) && hO && hO(OO))
        }), [TO, hO, GO]),
        Ry = (0, kO.useCallback)((function(OO, yO) {
          var EO = [],
            kO = [];
          OO.forEach((function(OO) {
            var yO = ky(YO(OO, sO), 2),
              LO = yO[0],
              zO = yO[1],
              BO = ky(XO(OO, dO, nO), 2),
              HO = BO[0],
              QO = BO[1],
              hO = JO ? JO(OO) : null;
            if (LO && HO && !hO) EO.push(OO);
            else {
              var VO = [zO, QO];
              hO && (VO = VO.concat(hO)), kO.push({
                file: OO,
                errors: VO.filter((function(OO) {
                  return OO
                }))
              })
            }
          })), (!BO && EO.length > 1 || BO && HO >= 1 && EO.length > HO) && (EO.forEach((function(OO) {
            kO.push({
              file: OO,
              errors: [IO]
            })
          })), EO.splice(0)), NO({
            acceptedFiles: EO,
            fileRejections: kO,
            type: "setFiles"
          }), tO && tO(EO, kO, yO), kO.length > 0 && wO && wO(kO, yO), EO.length > 0 && gO && gO(EO, yO)
        }), [NO, BO, sO, dO, nO, HO, tO, gO, wO, JO]),
        Ky = (0, kO.useCallback)((function(OO) {
          OO.preventDefault(), OO.persist(), my(OO), ny.current = [], PO(OO) && Promise.resolve(zO(OO)).then((function(yO) {
            CO(OO) && !GO || Ry(yO, OO)
          })).catch((function(OO) {
            return ty(OO)
          })), NO({
            type: "reset"
          })
        }), [zO, Ry, ty, GO]),
        cy = (0, kO.useCallback)((function() {
          if (Ly.current) {
            NO({
              type: "openDialog"
            }), iO();
            var OO = {
              multiple: BO,
              types: oO
            };
            window.showOpenFilePicker(OO).then((function(OO) {
              return zO(OO)
            })).then((function(OO) {
              Ry(OO, null), NO({
                type: "closeDialog"
              })
            })).catch((function(OO) {
              var yO;
              (yO = OO) instanceof DOMException && ("AbortError" === yO.name || yO.code === yO.ABORT_ERR) ? (lO(OO), NO({
                type: "closeDialog"
              })) : ! function(OO) {
                return OO instanceof DOMException && ("SecurityError" === OO.name || OO.code === OO.SECURITY_ERR)
              }(OO) ? ty(OO) : (Ly.current = !1, uO.current ? (uO.current.value = null, uO.current.click()) : ty(new Error("Cannot open the file picker because the https://developer.mozilla.org/en-US/docs/Web/API/File_System_Access_API is not supported and no <input> was provided.")))
            }))
          } else uO.current && (NO({
            type: "openDialog"
          }), iO(), uO.current.value = null, uO.current.click())
        }), [NO, iO, lO, UO, Ry, ty, oO, BO]),
        Fy = (0, kO.useCallback)((function(OO) {
          TO.current && TO.current.isEqualNode(OO.target) && (" " !== OO.key && "Enter" !== OO.key && 32 !== OO.keyCode && 13 !== OO.keyCode || (OO.preventDefault(), cy()))
        }), [TO, cy]),
        fy = (0, kO.useCallback)((function() {
          NO({
            type: "focus"
          })
        }), []),
        Gy = (0, kO.useCallback)((function() {
          NO({
            type: "blur"
          })
        }), []),
        Zy = (0, kO.useCallback)((function() {
          cO || (! function() {
            var OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window.navigator.userAgent;
            return function(OO) {
              return -1 !== OO.indexOf("MSIE") || -1 !== OO.indexOf("Trident/")
            }(OO) || function(OO) {
              return -1 !== OO.indexOf("Edge/")
            }(OO)
          }() ? cy() : setTimeout(cy, 0))
        }), [cO, cy]),
        vy = function(OO) {
          return LO ? null : OO
        },
        Jy = function(OO) {
          return FO ? null : vy(OO)
        },
        py = function(OO) {
          return fO ? null : vy(OO)
        },
        my = function(OO) {
          GO && OO.stopPropagation()
        },
        jy = (0, kO.useMemo)((function() {
          return function() {
            var OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
              yO = OO.refKey,
              EO = void 0 === yO ? "ref" : yO,
              kO = OO.role,
              zO = OO.onKeyDown,
              nO = OO.onFocus,
              dO = OO.onBlur,
              BO = OO.onClick,
              HO = OO.onDragEnter,
              QO = OO.onDragOver,
              hO = OO.onDragLeave,
              VO = OO.onDrop,
              tO = Hy(OO, Oy);
            return dy(dy(By({
              onKeyDown: Jy(WO(zO, Fy)),
              onFocus: Jy(WO(nO, fy)),
              onBlur: Jy(WO(dO, Gy)),
              onClick: vy(WO(BO, Zy)),
              onDragEnter: py(WO(HO, by)),
              onDragOver: py(WO(QO, Dy)),
              onDragLeave: py(WO(hO, Uy)),
              onDrop: py(WO(VO, Ky)),
              role: "string" === typeof kO && "" !== kO ? kO : "presentation"
            }, EO, TO), LO || FO ? {} : {
              tabIndex: 0
            }), tO)
          }
        }), [TO, Fy, fy, Gy, Zy, by, Dy, Uy, Ky, FO, fO, LO]),
        sy = (0, kO.useCallback)((function(OO) {
          OO.stopPropagation()
        }), []),
        oy = (0, kO.useMemo)((function() {
          return function() {
            var OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
              yO = OO.refKey,
              EO = void 0 === yO ? "ref" : yO,
              kO = OO.onChange,
              LO = OO.onClick,
              zO = Hy(OO, yy);
            return dy(dy({}, By({
              accept: sO,
              multiple: BO,
              type: "file",
              style: {
                display: "none"
              },
              onChange: vy(WO(kO, Ky)),
              onClick: vy(WO(LO, sy)),
              tabIndex: -1
            }, EO, uO)), zO)
          }
        }), [uO, EO, BO, Ky, LO]);
      return dy(dy({}, xO), {}, {
        iG: SO && !LO,
        getRootProps: jy,
        getInputProps: oy,
        rootRef: TO,
        inputRef: uO,
        open: vy(cy)
      })
    }

    function gy(OO, yO) {
      switch (yO.type) {
        case "focus":
          return dy(dy({}, OO), {}, {
            iG: !0
          });
        case "blur":
          return dy(dy({}, OO), {}, {
            iG: !1
          });
        case "openDialog":
          return dy(dy({}, Vy), {}, {
            isFileDialogActive: !0
          });
        case "closeDialog":
          return dy(dy({}, OO), {}, {
            isFileDialogActive: !1
          });
        case "setDraggedFiles":
          return dy(dy({}, OO), {}, {
            isDragActive: yO.isDragActive,
            isDragAccept: yO.isDragAccept,
            isDragReject: yO.isDragReject
          });
        case "setFiles":
          return dy(dy({}, OO), {}, {
            acceptedFiles: yO.acceptedFiles,
            fileRejections: yO.fileRejections
          });
        case "reset":
          return dy({}, Vy);
        default:
          return OO
      }
    }

    function wy() {}
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);