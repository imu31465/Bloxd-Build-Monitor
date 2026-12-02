export const id = 126;
export const ids = [126];
export const modules = {
  6426: (VV, XV) => {
    XV.b = function(VV, XV) {
      if (VV && XV) {
        var PV = Array.isArray(XV) ? XV : XV.split(","),
          tV = VV.name || "",
          pV = (VV.type || "").toLowerCase(),
          fV = pV.replace(/\/.*$/, "");
        return PV.some((function(VV) {
          var XV = VV.trim().toLowerCase();
          return "." === XV.charAt(0) ? tV.toLowerCase().endsWith(XV) : XV.endsWith("/*") ? fV === XV.replace(/\/.*$/, "") : pV === XV
        }))
      }
      return !0
    }
  },
  6401: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => kX
    });
    var tV = PV(70),
      pV = PV(6410),
      fV = PV.n(pV);

    function IV(VV, XV, PV, tV) {
      return new(PV || (PV = Promise))((function(pV, fV) {
        function IV(VV) {
          try {
            gV(tV.next(VV))
          } catch (XV) {
            fV(XV)
          }
        }

        function SV(VV) {
          try {
            gV(tV.throw(VV))
          } catch (XV) {
            fV(XV)
          }
        }

        function gV(VV) {
          var XV;
          VV.done ? pV(VV.value) : (XV = VV.value, XV instanceof PV ? XV : new PV((function(VV) {
            VV(XV)
          }))).then(IV, SV)
        }
        gV((tV = tV.apply(VV, XV || [])).next())
      }))
    }

    function SV(VV, XV) {
      var PV, tV, pV, fV, IV = {
        label: 0,
        sent: function() {
          if (1 & pV[0]) throw pV[1];
          return pV[1]
        },
        trys: [],
        ops: []
      };
      return fV = {
        next: SV(0),
        throw: SV(1),
        return: SV(2)
      }, "function" === typeof Symbol && (fV[Symbol.iterator] = function() {
        return this
      }), fV;

      function SV(SV) {
        return function(gV) {
          return function(SV) {
            if (PV) throw new TypeError("Generator is already executing.");
            for (; fV && (fV = 0, SV[0] && (IV = 0)), IV;) try {
              if (PV = 1, tV && (pV = 2 & SV[0] ? tV.return : SV[0] ? tV.throw || ((pV = tV.return) && pV.call(tV), 0) : tV.next) && !(pV = pV.call(tV, SV[1])).done) return pV;
              switch (tV = 0, pV && (SV = [2 & SV[0], pV.value]), SV[0]) {
                case 0:
                case 1:
                  pV = SV;
                  break;
                case 4:
                  return IV.label++, {
                    value: SV[1],
                    done: !1
                  };
                case 5:
                  IV.label++, tV = SV[1], SV = [0];
                  continue;
                case 7:
                  SV = IV.ops.pop(), IV.trys.pop();
                  continue;
                default:
                  if (!(pV = (pV = IV.trys).length > 0 && pV[pV.length - 1]) && (6 === SV[0] || 2 === SV[0])) {
                    IV = 0;
                    continue
                  }
                  if (3 === SV[0] && (!pV || SV[1] > pV[0] && SV[1] < pV[3])) {
                    IV.label = SV[1];
                    break
                  }
                  if (6 === SV[0] && IV.label < pV[1]) {
                    IV.label = pV[1], pV = SV;
                    break
                  }
                  if (pV && IV.label < pV[2]) {
                    IV.label = pV[2], IV.ops.push(SV);
                    break
                  }
                  pV[2] && IV.ops.pop(), IV.trys.pop();
                  continue
              }
              SV = XV.call(VV, IV)
            } catch (gV) {
              SV = [6, gV], tV = 0
            } finally {
              PV = pV = 0
            }
            if (5 & SV[0]) throw SV[1];
            return {
              value: SV[0] ? SV[1] : void 0,
              done: !0
            }
          }([SV, gV])
        }
      }
    }
    Object.create;

    function gV(VV, XV) {
      var PV = "function" === typeof Symbol && VV[Symbol.iterator];
      if (!PV) return VV;
      var tV, pV, fV = PV.call(VV),
        IV = [];
      try {
        for (;
          (void 0 === XV || XV-- > 0) && !(tV = fV.next()).done;) IV.push(tV.value)
      } catch (SV) {
        pV = {
          error: SV
        }
      } finally {
        try {
          tV && !tV.done && (PV = fV.return) && PV.call(fV)
        } finally {
          if (pV) throw pV.error
        }
      }
      return IV
    }

    function jV(VV, XV, PV) {
      if (PV || 2 === arguments.length)
        for (var tV, pV = 0, fV = XV.length; pV < fV; pV++) !tV && pV in XV || (tV || (tV = Array.prototype.slice.call(XV, 0, pV)), tV[pV] = XV[pV]);
      return VV.concat(tV || Array.prototype.slice.call(XV))
    }
    Object.create;
    "function" === typeof SuppressedError && SuppressedError;
    var ZV = new Map([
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
      ["WI", "application/vnd.ms-outlook"]
    ]);

    function cV(VV, XV) {
      var PV = function(VV) {
        var XV = VV.name;
        if (XV && -1 !== XV.lastIndexOf(".") && !VV.type) {
          var PV = XV.split(".").pop().toLowerCase(),
            tV = ZV.get(PV);
          tV && Object.defineProperty(VV, "type", {
            value: tV,
            writable: !1,
            configurable: !1,
            enumerable: !0
          })
        }
        return VV
      }(VV);
      if ("string" !== typeof PV.path) {
        var tV = VV.webkitRelativePath;
        Object.defineProperty(PV, "path", {
          value: "string" === typeof XV ? XV : "string" === typeof tV && tV.length > 0 ? tV : VV.name,
          writable: !1,
          configurable: !1,
          enumerable: !0
        })
      }
      return PV
    }
    var bV = [".DS_Store", "Thumbs.db"];

    function kV(VV) {
      return "object" === typeof VV && null !== VV
    }

    function LV(VV) {
      return eV(VV.target.files).map((function(VV) {
        return cV(VV)
      }))
    }

    function TV(VV) {
      return IV(this, void 0, void 0, (function() {
        return SV(this, (function(XV) {
          switch (XV.label) {
            case 0:
              return [4, Promise.all(VV.map((function(VV) {
                return VV.getFile()
              })))];
            case 1:
              return [2, XV.sent().map((function(VV) {
                return cV(VV)
              }))]
          }
        }))
      }))
    }

    function wV(VV, XV) {
      return IV(this, void 0, void 0, (function() {
        var PV;
        return SV(this, (function(tV) {
          switch (tV.label) {
            case 0:
              return VV.items ? (PV = eV(VV.items).filter((function(VV) {
                return "file" === VV.kind
              })), "drop" !== XV ? [2, PV] : [4, Promise.all(PV.map(sV))]) : [3, 2];
            case 1:
              return [2, nV(YV(tV.sent()))];
            case 2:
              return [2, nV(eV(VV.files).map((function(VV) {
                return cV(VV)
              })))]
          }
        }))
      }))
    }

    function nV(VV) {
      return VV.filter((function(VV) {
        return -1 === bV.indexOf(VV.name)
      }))
    }

    function eV(VV) {
      if (null === VV) return [];
      for (var XV = [], PV = 0; PV < VV.length; PV++) {
        var tV = VV[PV];
        XV.push(tV)
      }
      return XV
    }

    function sV(VV) {
      if ("function" !== typeof VV.webkitGetAsEntry) return UV(VV);
      var XV = VV.webkitGetAsEntry();
      return XV && XV.isDirectory ? lV(XV) : UV(VV)
    }

    function YV(VV) {
      return VV.reduce((function(VV, XV) {
        return jV(jV([], gV(VV), !1), gV(Array.isArray(XV) ? YV(XV) : [XV]), !1)
      }), [])
    }

    function UV(VV) {
      var XV = VV.getAsFile();
      if (!XV) return Promise.reject("".concat(VV, " is not a File"));
      var PV = cV(XV);
      return Promise.resolve(PV)
    }

    function CV(VV) {
      return IV(this, void 0, void 0, (function() {
        return SV(this, (function(XV) {
          return [2, VV.isDirectory ? lV(VV) : EV(VV)]
        }))
      }))
    }

    function lV(VV) {
      var XV = VV.createReader();
      return new Promise((function(VV, PV) {
        var tV = [];
        ! function pV() {
          var fV = this;
          XV.readEntries((function(XV) {
            return IV(fV, void 0, void 0, (function() {
              var fV, IV, gV;
              return SV(this, (function(SV) {
                switch (SV.label) {
                  case 0:
                    if (XV.length) return [3, 5];
                    SV.label = 1;
                  case 1:
                    return SV.trys.push([1, 3, , 4]), [4, Promise.all(tV)];
                  case 2:
                    return fV = SV.sent(), VV(fV), [3, 4];
                  case 3:
                    return IV = SV.sent(), PV(IV), [3, 4];
                  case 4:
                    return [3, 6];
                  case 5:
                    gV = Promise.all(XV.map(CV)), tV.push(gV), pV(), SV.label = 6;
                  case 6:
                    return [2]
                }
              }))
            }))
          }), (function(VV) {
            PV(VV)
          }))
        }()
      }))
    }

    function EV(VV) {
      return IV(this, void 0, void 0, (function() {
        return SV(this, (function(XV) {
          return [2, new Promise((function(XV, PV) {
            VV.file((function(PV) {
              var tV = cV(PV, VV.fullPath);
              XV(tV)
            }), (function(VV) {
              PV(VV)
            }))
          }))]
        }))
      }))
    }
    var OV = PV(6426);

    function FV(VV) {
      return function(VV) {
        if (Array.isArray(VV)) return iV(VV)
      }(VV) || function(VV) {
        if ("undefined" !== typeof Symbol && null != VV[Symbol.iterator] || null != VV["@@iterator"]) return Array.from(VV)
      }(VV) || aV(VV) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function KV(VV, XV) {
      var PV = Object.keys(VV);
      if (Object.getOwnPropertySymbols) {
        var tV = Object.getOwnPropertySymbols(VV);
        XV && (tV = tV.filter((function(XV) {
          return Object.getOwnPropertyDescriptor(VV, XV).enumerable
        }))), PV.push.apply(PV, tV)
      }
      return PV
    }

    function rV(VV) {
      for (var XV = 1; XV < arguments.length; XV++) {
        var PV = null != arguments[XV] ? arguments[XV] : {};
        XV % 2 ? KV(Object(PV), !0).forEach((function(XV) {
          WV(VV, XV, PV[XV])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(VV, Object.getOwnPropertyDescriptors(PV)) : KV(Object(PV)).forEach((function(XV) {
          Object.defineProperty(VV, XV, Object.getOwnPropertyDescriptor(PV, XV))
        }))
      }
      return VV
    }

    function WV(VV, XV, PV) {
      return XV in VV ? Object.defineProperty(VV, XV, {
        value: PV,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : VV[XV] = PV, VV
    }

    function dV(VV, XV) {
      return function(VV) {
        if (Array.isArray(VV)) return VV
      }(VV) || function(VV, XV) {
        var PV = null == VV ? null : "undefined" !== typeof Symbol && VV[Symbol.iterator] || VV["@@iterator"];
        if (null == PV) return;
        var tV, pV, fV = [],
          IV = !0,
          SV = !1;
        try {
          for (PV = PV.call(VV); !(IV = (tV = PV.next()).done) && (fV.push(tV.value), !XV || fV.length !== XV); IV = !0);
        } catch (gV) {
          SV = !0, pV = gV
        } finally {
          try {
            IV || null == PV.return || PV.return()
          } finally {
            if (SV) throw pV
          }
        }
        return fV
      }(VV, XV) || aV(VV, XV) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function aV(VV, XV) {
      if (VV) {
        if ("string" === typeof VV) return iV(VV, XV);
        var PV = Object.prototype.toString.call(VV).slice(8, -1);
        return "Object" === PV && VV.constructor && (PV = VV.constructor.name), "Map" === PV || "Set" === PV ? Array.from(VV) : "Arguments" === PV || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(PV) ? iV(VV, XV) : void 0
      }
    }

    function iV(VV, XV) {
      (null == XV || XV > VV.length) && (XV = VV.length);
      for (var PV = 0, tV = new Array(XV); PV < XV; PV++) tV[PV] = VV[PV];
      return tV
    }
    var zV = "file-invalid-type",
      uV = "file-too-large",
      vV = "file-too-small",
      DV = "too-many-files",
      BV = function(VV) {
        VV = Array.isArray(VV) && 1 === VV.length ? VV[0] : VV;
        var XV = Array.isArray(VV) ? "one of ".concat(VV.join(", ")) : VV;
        return {
          code: zV,
          message: "File type must be ".concat(XV)
        }
      },
      QV = function(VV) {
        return {
          code: uV,
          message: "File is larger than ".concat(VV, " ").concat(1 === VV ? "byte" : "bytes")
        }
      },
      oV = function(VV) {
        return {
          code: vV,
          message: "File is smaller than ".concat(VV, " ").concat(1 === VV ? "byte" : "bytes")
        }
      },
      hV = {
        code: DV,
        message: "Too many files"
      };

    function qV(VV, XV) {
      var PV = "application/x-moz-file" === VV.type || (0, OV.b)(VV, XV);
      return [PV, PV ? null : BV(XV)]
    }

    function GV(VV, XV, PV) {
      if (JV(VV.size))
        if (JV(XV) && JV(PV)) {
          if (VV.size > PV) return [!1, QV(PV)];
          if (VV.size < XV) return [!1, oV(XV)]
        } else {
          if (JV(XV) && VV.size < XV) return [!1, oV(XV)];
          if (JV(PV) && VV.size > PV) return [!1, QV(PV)]
        } return [!0, null]
    }

    function JV(VV) {
      return void 0 !== VV && null !== VV
    }

    function NV(VV) {
      return "function" === typeof VV.isPropagationStopped ? VV.isPropagationStopped() : "undefined" !== typeof VV.cancelBubble && VV.cancelBubble
    }

    function RV(VV) {
      return VV.dataTransfer ? Array.prototype.some.call(VV.dataTransfer.types, (function(VV) {
        return "Files" === VV || "application/x-moz-file" === VV
      })) : !!VV.target && !!VV.target.files
    }

    function MV(VV) {
      VV.preventDefault()
    }

    function AV() {
      for (var VV = arguments.length, XV = new Array(VV), PV = 0; PV < VV; PV++) XV[PV] = arguments[PV];
      return function(VV) {
        for (var PV = arguments.length, tV = new Array(PV > 1 ? PV - 1 : 0), pV = 1; pV < PV; pV++) tV[pV - 1] = arguments[pV];
        return XV.some((function(XV) {
          return !NV(VV) && XV && XV.apply(void 0, [VV].concat(tV)), NV(VV)
        }))
      }
    }

    function yV(VV) {
      return "audio/*" === VV || "video/*" === VV || "image/*" === VV || "text/*" === VV || /\w+\/[-+.\w]+/g.test(VV)
    }

    function xV(VV) {
      return /^.*\.[\w]+$/.test(VV)
    }
    var HV = ["children"],
      mV = ["open"],
      VX = ["refKey", "role", "onKeyDown", "onFocus", "onBlur", "onClick", "onDragEnter", "onDragOver", "onDragLeave", "onDrop"],
      XX = ["refKey", "onChange", "onClick"];

    function PX(VV) {
      return function(VV) {
        if (Array.isArray(VV)) return fX(VV)
      }(VV) || function(VV) {
        if ("undefined" !== typeof Symbol && null != VV[Symbol.iterator] || null != VV["@@iterator"]) return Array.from(VV)
      }(VV) || pX(VV) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function tX(VV, XV) {
      return function(VV) {
        if (Array.isArray(VV)) return VV
      }(VV) || function(VV, XV) {
        var PV = null == VV ? null : "undefined" !== typeof Symbol && VV[Symbol.iterator] || VV["@@iterator"];
        if (null == PV) return;
        var tV, pV, fV = [],
          IV = !0,
          SV = !1;
        try {
          for (PV = PV.call(VV); !(IV = (tV = PV.next()).done) && (fV.push(tV.value), !XV || fV.length !== XV); IV = !0);
        } catch (gV) {
          SV = !0, pV = gV
        } finally {
          try {
            IV || null == PV.return || PV.return()
          } finally {
            if (SV) throw pV
          }
        }
        return fV
      }(VV, XV) || pX(VV, XV) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function pX(VV, XV) {
      if (VV) {
        if ("string" === typeof VV) return fX(VV, XV);
        var PV = Object.prototype.toString.call(VV).slice(8, -1);
        return "Object" === PV && VV.constructor && (PV = VV.constructor.name), "Map" === PV || "Set" === PV ? Array.from(VV) : "Arguments" === PV || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(PV) ? fX(VV, XV) : void 0
      }
    }

    function fX(VV, XV) {
      (null == XV || XV > VV.length) && (XV = VV.length);
      for (var PV = 0, tV = new Array(XV); PV < XV; PV++) tV[PV] = VV[PV];
      return tV
    }

    function IX(VV, XV) {
      var PV = Object.keys(VV);
      if (Object.getOwnPropertySymbols) {
        var tV = Object.getOwnPropertySymbols(VV);
        XV && (tV = tV.filter((function(XV) {
          return Object.getOwnPropertyDescriptor(VV, XV).enumerable
        }))), PV.push.apply(PV, tV)
      }
      return PV
    }

    function SX(VV) {
      for (var XV = 1; XV < arguments.length; XV++) {
        var PV = null != arguments[XV] ? arguments[XV] : {};
        XV % 2 ? IX(Object(PV), !0).forEach((function(XV) {
          gX(VV, XV, PV[XV])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(VV, Object.getOwnPropertyDescriptors(PV)) : IX(Object(PV)).forEach((function(XV) {
          Object.defineProperty(VV, XV, Object.getOwnPropertyDescriptor(PV, XV))
        }))
      }
      return VV
    }

    function gX(VV, XV, PV) {
      return XV in VV ? Object.defineProperty(VV, XV, {
        value: PV,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : VV[XV] = PV, VV
    }

    function jX(VV, XV) {
      if (null == VV) return {};
      var PV, tV, pV = function(VV, XV) {
        if (null == VV) return {};
        var PV, tV, pV = {},
          fV = Object.keys(VV);
        for (tV = 0; tV < fV.length; tV++) PV = fV[tV], XV.indexOf(PV) >= 0 || (pV[PV] = VV[PV]);
        return pV
      }(VV, XV);
      if (Object.getOwnPropertySymbols) {
        var fV = Object.getOwnPropertySymbols(VV);
        for (tV = 0; tV < fV.length; tV++) PV = fV[tV], XV.indexOf(PV) >= 0 || Object.prototype.propertyIsEnumerable.call(VV, PV) && (pV[PV] = VV[PV])
      }
      return pV
    }
    var ZX = (0, tV.forwardRef)((function(VV, XV) {
      var PV = VV.children,
        pV = kX(jX(VV, HV)),
        fV = pV.open,
        IV = jX(pV, mV);
      return (0, tV.useImperativeHandle)(XV, (function() {
        return {
          open: fV
        }
      }), [fV]), tV.createElement(tV.Fragment, null, PV(SX(SX({}, IV), {}, {
        open: fV
      })))
    }));
    ZX.displayName = "Dropzone";
    var cX = {
      disabled: !1,
      getFilesFromEvent: function(VV) {
        return IV(this, void 0, void 0, (function() {
          return SV(this, (function(XV) {
            return kV(VV) && kV(VV.dataTransfer) ? [2, wV(VV.dataTransfer, VV.type)] : function(VV) {
              return kV(VV) && kV(VV.target)
            }(VV) ? [2, LV(VV)] : Array.isArray(VV) && VV.every((function(VV) {
              return "getFile" in VV && "function" === typeof VV.getFile
            })) ? [2, TV(VV)] : [2, []]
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
    ZX.defaultProps = cX, ZX.propTypes = {
      children: fV().func,
      accept: fV().objectOf(fV().arrayOf(fV().string)),
      multiple: fV().bool,
      preventDropOnDocument: fV().bool,
      noClick: fV().bool,
      noKeyboard: fV().bool,
      noDrag: fV().bool,
      noDragEventsBubbling: fV().bool,
      minSize: fV().number,
      maxSize: fV().number,
      maxFiles: fV().number,
      disabled: fV().bool,
      getFilesFromEvent: fV().func,
      onFileDialogCancel: fV().func,
      onFileDialogOpen: fV().func,
      useFsAccessApi: fV().bool,
      autoFocus: fV().bool,
      onDragEnter: fV().func,
      onDragLeave: fV().func,
      onDragOver: fV().func,
      onDrop: fV().func,
      onDropAccepted: fV().func,
      onDropRejected: fV().func,
      onError: fV().func,
      validator: fV().func
    };
    var bX = {
      aG: !1,
      isFileDialogActive: !1,
      isDragActive: !1,
      isDragAccept: !1,
      isDragReject: !1,
      acceptedFiles: [],
      fileRejections: []
    };

    function kX() {
      var VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        XV = SX(SX({}, cX), VV),
        PV = XV.accept,
        pV = XV.disabled,
        fV = XV.getFilesFromEvent,
        IV = XV.maxSize,
        SV = XV.minSize,
        gV = XV.multiple,
        jV = XV.maxFiles,
        ZV = XV.onDragEnter,
        cV = XV.onDragLeave,
        bV = XV.onDragOver,
        kV = XV.onDrop,
        LV = XV.onDropAccepted,
        TV = XV.onDropRejected,
        wV = XV.onFileDialogCancel,
        nV = XV.onFileDialogOpen,
        eV = XV.useFsAccessApi,
        sV = XV.autoFocus,
        YV = XV.preventDropOnDocument,
        UV = XV.noClick,
        CV = XV.noKeyboard,
        lV = XV.noDrag,
        EV = XV.noDragEventsBubbling,
        OV = XV.onError,
        KV = XV.validator,
        aV = (0, tV.useMemo)((function() {
          return function(VV) {
            if (JV(VV)) return Object.entries(VV).reduce((function(VV, XV) {
              var PV = dV(XV, 2),
                tV = PV[0],
                pV = PV[1];
              return [].concat(FV(VV), [tV], FV(pV))
            }), []).filter((function(VV) {
              return yV(VV) || xV(VV)
            })).join(",")
          }(PV)
        }), [PV]),
        iV = (0, tV.useMemo)((function() {
          return function(VV) {
            return JV(VV) ? [{
              description: "Files",
              accept: Object.entries(VV).filter((function(VV) {
                var XV = dV(VV, 2),
                  PV = XV[0],
                  tV = XV[1],
                  pV = !0;
                return yV(PV) || (console.warn('Skipped "'.concat(PV, '" because it is not a valid MIME type. Check https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types/Common_types for a list of valid MIME types.')), pV = !1), Array.isArray(tV) && tV.every(xV) || (console.warn('Skipped "'.concat(PV, '" because an invalid file extension was provided.')), pV = !1), pV
              })).reduce((function(VV, XV) {
                var PV = dV(XV, 2),
                  tV = PV[0],
                  pV = PV[1];
                return rV(rV({}, VV), {}, WV({}, tV, pV))
              }), {})
            }] : VV
          }(PV)
        }), [PV]),
        zV = (0, tV.useMemo)((function() {
          return "function" === typeof nV ? nV : TX
        }), [nV]),
        uV = (0, tV.useMemo)((function() {
          return "function" === typeof wV ? wV : TX
        }), [wV]),
        vV = (0, tV.useRef)(null),
        DV = (0, tV.useRef)(null),
        BV = tX((0, tV.useReducer)(LX, bX), 2),
        QV = BV[0],
        oV = BV[1],
        HV = QV.aG,
        mV = QV.isFileDialogActive,
        pX = (0, tV.useRef)("undefined" !== typeof window && window.isSecureContext && eV && "showOpenFilePicker" in window),
        fX = function() {
          !pX.current && mV && setTimeout((function() {
            DV.current && (DV.current.files.length || (oV({
              type: "closeDialog"
            }), uV()))
          }), 300)
        };
      (0, tV.useEffect)((function() {
        return window.addEventListener("focus", fX, !1),
          function() {
            window.removeEventListener("focus", fX, !1)
          }
      }), [DV, mV, uV, pX]);
      var IX = (0, tV.useRef)([]),
        ZX = function(VV) {
          vV.current && vV.current.contains(VV.target) || (VV.preventDefault(), IX.current = [])
        };
      (0, tV.useEffect)((function() {
        return YV && (document.addEventListener("dragover", MV, !1), document.addEventListener("drop", ZX, !1)),
          function() {
            YV && (document.removeEventListener("dragover", MV), document.removeEventListener("drop", ZX))
          }
      }), [vV, YV]), (0, tV.useEffect)((function() {
        return !pV && sV && vV.current && vV.current.focus(),
          function() {}
      }), [vV, sV, pV]);
      var kX = (0, tV.useCallback)((function(VV) {
          OV ? OV(VV) : console.error(VV)
        }), [OV]),
        wX = (0, tV.useCallback)((function(VV) {
          VV.preventDefault(), VV.persist(), WX(VV), IX.current = [].concat(PX(IX.current), [VV.target]), RV(VV) && Promise.resolve(fV(VV)).then((function(XV) {
            if (!NV(VV) || EV) {
              var PV = XV.length,
                tV = PV > 0 && function(VV) {
                  var XV = VV.files,
                    PV = VV.accept,
                    tV = VV.minSize,
                    pV = VV.maxSize,
                    fV = VV.multiple,
                    IV = VV.maxFiles,
                    SV = VV.validator;
                  return !(!fV && XV.length > 1 || fV && IV >= 1 && XV.length > IV) && XV.every((function(VV) {
                    var XV = dV(qV(VV, PV), 1)[0],
                      fV = dV(GV(VV, tV, pV), 1)[0],
                      IV = SV ? SV(VV) : null;
                    return XV && fV && !IV
                  }))
                }({
                  files: XV,
                  accept: aV,
                  minSize: SV,
                  maxSize: IV,
                  multiple: gV,
                  maxFiles: jV,
                  validator: KV
                });
              oV({
                isDragAccept: tV,
                isDragReject: PV > 0 && !tV,
                isDragActive: !0,
                type: "setDraggedFiles"
              }), ZV && ZV(VV)
            }
          })).catch((function(VV) {
            return kX(VV)
          }))
        }), [fV, ZV, kX, EV, aV, SV, IV, gV, jV, KV]),
        nX = (0, tV.useCallback)((function(VV) {
          VV.preventDefault(), VV.persist(), WX(VV);
          var XV = RV(VV);
          if (XV && VV.dataTransfer) try {
            VV.dataTransfer.dropEffect = "copy"
          } catch (PV) {}
          return XV && bV && bV(VV), !1
        }), [bV, EV]),
        eX = (0, tV.useCallback)((function(VV) {
          VV.preventDefault(), VV.persist(), WX(VV);
          var XV = IX.current.filter((function(VV) {
              return vV.current && vV.current.contains(VV)
            })),
            PV = XV.indexOf(VV.target); - 1 !== PV && XV.splice(PV, 1), IX.current = XV, XV.length > 0 || (oV({
            type: "setDraggedFiles",
            isDragActive: !1,
            isDragAccept: !1,
            isDragReject: !1
          }), RV(VV) && cV && cV(VV))
        }), [vV, cV, EV]),
        sX = (0, tV.useCallback)((function(VV, XV) {
          var PV = [],
            tV = [];
          VV.forEach((function(VV) {
            var XV = tX(qV(VV, aV), 2),
              pV = XV[0],
              fV = XV[1],
              gV = tX(GV(VV, SV, IV), 2),
              jV = gV[0],
              ZV = gV[1],
              cV = KV ? KV(VV) : null;
            if (pV && jV && !cV) PV.push(VV);
            else {
              var bV = [fV, ZV];
              cV && (bV = bV.concat(cV)), tV.push({
                file: VV,
                errors: bV.filter((function(VV) {
                  return VV
                }))
              })
            }
          })), (!gV && PV.length > 1 || gV && jV >= 1 && PV.length > jV) && (PV.forEach((function(VV) {
            tV.push({
              file: VV,
              errors: [hV]
            })
          })), PV.splice(0)), oV({
            acceptedFiles: PV,
            fileRejections: tV,
            type: "setFiles"
          }), kV && kV(PV, tV, XV), tV.length > 0 && TV && TV(tV, XV), PV.length > 0 && LV && LV(PV, XV)
        }), [oV, gV, aV, SV, IV, jV, kV, LV, TV, KV]),
        YX = (0, tV.useCallback)((function(VV) {
          VV.preventDefault(), VV.persist(), WX(VV), IX.current = [], RV(VV) && Promise.resolve(fV(VV)).then((function(XV) {
            NV(VV) && !EV || sX(XV, VV)
          })).catch((function(VV) {
            return kX(VV)
          })), oV({
            type: "reset"
          })
        }), [fV, sX, kX, EV]),
        UX = (0, tV.useCallback)((function() {
          if (pX.current) {
            oV({
              type: "openDialog"
            }), zV();
            var VV = {
              multiple: gV,
              types: iV
            };
            window.showOpenFilePicker(VV).then((function(VV) {
              return fV(VV)
            })).then((function(VV) {
              sX(VV, null), oV({
                type: "closeDialog"
              })
            })).catch((function(VV) {
              var XV;
              (XV = VV) instanceof DOMException && ("AbortError" === XV.name || XV.code === XV.ABORT_ERR) ? (uV(VV), oV({
                type: "closeDialog"
              })) : ! function(VV) {
                return VV instanceof DOMException && ("SecurityError" === VV.name || VV.code === VV.SECURITY_ERR)
              }(VV) ? kX(VV) : (pX.current = !1, DV.current ? (DV.current.value = null, DV.current.click()) : kX(new Error("Cannot open the file picker because the https://developer.mozilla.org/en-US/docs/Web/API/File_System_Access_API is not supported and no <input> was provided.")))
            }))
          } else DV.current && (oV({
            type: "openDialog"
          }), zV(), DV.current.value = null, DV.current.click())
        }), [oV, zV, uV, eV, sX, kX, iV, gV]),
        CX = (0, tV.useCallback)((function(VV) {
          vV.current && vV.current.isEqualNode(VV.target) && (" " !== VV.key && "Enter" !== VV.key && 32 !== VV.keyCode && 13 !== VV.keyCode || (VV.preventDefault(), UX()))
        }), [vV, UX]),
        lX = (0, tV.useCallback)((function() {
          oV({
            type: "focus"
          })
        }), []),
        EX = (0, tV.useCallback)((function() {
          oV({
            type: "blur"
          })
        }), []),
        OX = (0, tV.useCallback)((function() {
          UV || (! function() {
            var VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window.navigator.userAgent;
            return function(VV) {
              return -1 !== VV.indexOf("MSIE") || -1 !== VV.indexOf("Trident/")
            }(VV) || function(VV) {
              return -1 !== VV.indexOf("Edge/")
            }(VV)
          }() ? UX() : setTimeout(UX, 0))
        }), [UV, UX]),
        FX = function(VV) {
          return pV ? null : VV
        },
        KX = function(VV) {
          return CV ? null : FX(VV)
        },
        rX = function(VV) {
          return lV ? null : FX(VV)
        },
        WX = function(VV) {
          EV && VV.stopPropagation()
        },
        dX = (0, tV.useMemo)((function() {
          return function() {
            var VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
              XV = VV.refKey,
              PV = void 0 === XV ? "ref" : XV,
              tV = VV.role,
              fV = VV.onKeyDown,
              IV = VV.onFocus,
              SV = VV.onBlur,
              gV = VV.onClick,
              jV = VV.onDragEnter,
              ZV = VV.onDragOver,
              cV = VV.onDragLeave,
              bV = VV.onDrop,
              kV = jX(VV, VX);
            return SX(SX(gX({
              onKeyDown: KX(AV(fV, CX)),
              onFocus: KX(AV(IV, lX)),
              onBlur: KX(AV(SV, EX)),
              onClick: FX(AV(gV, OX)),
              onDragEnter: rX(AV(jV, wX)),
              onDragOver: rX(AV(ZV, nX)),
              onDragLeave: rX(AV(cV, eX)),
              onDrop: rX(AV(bV, YX)),
              role: "string" === typeof tV && "" !== tV ? tV : "presentation"
            }, PV, vV), pV || CV ? {} : {
              tabIndex: 0
            }), kV)
          }
        }), [vV, CX, lX, EX, OX, wX, nX, eX, YX, CV, lV, pV]),
        aX = (0, tV.useCallback)((function(VV) {
          VV.stopPropagation()
        }), []),
        iX = (0, tV.useMemo)((function() {
          return function() {
            var VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
              XV = VV.refKey,
              PV = void 0 === XV ? "ref" : XV,
              tV = VV.onChange,
              pV = VV.onClick,
              fV = jX(VV, XX);
            return SX(SX({}, gX({
              accept: aV,
              multiple: gV,
              type: "file",
              style: {
                display: "none"
              },
              onChange: FX(AV(tV, YX)),
              onClick: FX(AV(pV, aX)),
              tabIndex: -1
            }, PV, DV)), fV)
          }
        }), [DV, PV, gV, YX, pV]);
      return SX(SX({}, QV), {}, {
        aG: HV && !pV,
        getRootProps: dX,
        getInputProps: iX,
        rootRef: vV,
        inputRef: DV,
        open: FX(UX)
      })
    }

    function LX(VV, XV) {
      switch (XV.type) {
        case "focus":
          return SX(SX({}, VV), {}, {
            aG: !0
          });
        case "blur":
          return SX(SX({}, VV), {}, {
            aG: !1
          });
        case "openDialog":
          return SX(SX({}, bX), {}, {
            isFileDialogActive: !0
          });
        case "closeDialog":
          return SX(SX({}, VV), {}, {
            isFileDialogActive: !1
          });
        case "setDraggedFiles":
          return SX(SX({}, VV), {}, {
            isDragActive: XV.isDragActive,
            isDragAccept: XV.isDragAccept,
            isDragReject: XV.isDragReject
          });
        case "setFiles":
          return SX(SX({}, VV), {}, {
            acceptedFiles: XV.acceptedFiles,
            fileRejections: XV.fileRejections
          });
        case "reset":
          return SX({}, bX);
        default:
          return VV
      }
    }

    function TX() {}
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);