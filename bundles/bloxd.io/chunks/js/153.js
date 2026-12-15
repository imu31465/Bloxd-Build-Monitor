export const id = 153;
export const ids = [153];
export const modules = {
  7742: (DD, JD) => {
    JD.c = function(DD, JD) {
      if (DD && JD) {
        var FD = Array.isArray(JD) ? JD : JD.split(","),
          kD = DD.name || "",
          sD = (DD.type || "").toLowerCase(),
          UD = sD.replace(/\/.*$/, "");
        return FD.some((function(DD) {
          var JD = DD.trim().toLowerCase();
          return "." === JD.charAt(0) ? kD.toLowerCase().endsWith(JD) : JD.endsWith("/*") ? UD === JD.replace(/\/.*$/, "") : sD === JD
        }))
      }
      return !0
    }
  },
  7723: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => eJ
    });
    var kD = FD(66),
      sD = FD(7727),
      UD = FD.n(sD);

    function xD(DD, JD, FD, kD) {
      return new(FD || (FD = Promise))((function(sD, UD) {
        function xD(DD) {
          try {
            uD(kD.next(DD))
          } catch (JD) {
            UD(JD)
          }
        }

        function dD(DD) {
          try {
            uD(kD.throw(DD))
          } catch (JD) {
            UD(JD)
          }
        }

        function uD(DD) {
          var JD;
          DD.done ? sD(DD.value) : (JD = DD.value, JD instanceof FD ? JD : new FD((function(DD) {
            DD(JD)
          }))).then(xD, dD)
        }
        uD((kD = kD.apply(DD, JD || [])).next())
      }))
    }

    function dD(DD, JD) {
      var FD, kD, sD, UD, xD = {
        label: 0,
        sent: function() {
          if (1 & sD[0]) throw sD[1];
          return sD[1]
        },
        trys: [],
        ops: []
      };
      return UD = {
        next: dD(0),
        throw: dD(1),
        return: dD(2)
      }, "function" === typeof Symbol && (UD[Symbol.iterator] = function() {
        return this
      }), UD;

      function dD(dD) {
        return function(uD) {
          return function(dD) {
            if (FD) throw new TypeError("Generator is already executing.");
            for (; UD && (UD = 0, dD[0] && (xD = 0)), xD;) try {
              if (FD = 1, kD && (sD = 2 & dD[0] ? kD.return : dD[0] ? kD.throw || ((sD = kD.return) && sD.call(kD), 0) : kD.next) && !(sD = sD.call(kD, dD[1])).done) return sD;
              switch (kD = 0, sD && (dD = [2 & dD[0], sD.value]), dD[0]) {
                case 0:
                case 1:
                  sD = dD;
                  break;
                case 4:
                  return xD.label++, {
                    value: dD[1],
                    done: !1
                  };
                case 5:
                  xD.label++, kD = dD[1], dD = [0];
                  continue;
                case 7:
                  dD = xD.ops.pop(), xD.trys.pop();
                  continue;
                default:
                  if (!(sD = (sD = xD.trys).length > 0 && sD[sD.length - 1]) && (6 === dD[0] || 2 === dD[0])) {
                    xD = 0;
                    continue
                  }
                  if (3 === dD[0] && (!sD || dD[1] > sD[0] && dD[1] < sD[3])) {
                    xD.label = dD[1];
                    break
                  }
                  if (6 === dD[0] && xD.label < sD[1]) {
                    xD.label = sD[1], sD = dD;
                    break
                  }
                  if (sD && xD.label < sD[2]) {
                    xD.label = sD[2], xD.ops.push(dD);
                    break
                  }
                  sD[2] && xD.ops.pop(), xD.trys.pop();
                  continue
              }
              dD = JD.call(DD, xD)
            } catch (uD) {
              dD = [6, uD], kD = 0
            } finally {
              FD = sD = 0
            }
            if (5 & dD[0]) throw dD[1];
            return {
              value: dD[0] ? dD[1] : void 0,
              done: !0
            }
          }([dD, uD])
        }
      }
    }
    Object.create;

    function uD(DD, JD) {
      var FD = "function" === typeof Symbol && DD[Symbol.iterator];
      if (!FD) return DD;
      var kD, sD, UD = FD.call(DD),
        xD = [];
      try {
        for (;
          (void 0 === JD || JD-- > 0) && !(kD = UD.next()).done;) xD.push(kD.value)
      } catch (dD) {
        sD = {
          error: dD
        }
      } finally {
        try {
          kD && !kD.done && (FD = UD.return) && FD.call(UD)
        } finally {
          if (sD) throw sD.error
        }
      }
      return xD
    }

    function pD(DD, JD, FD) {
      if (FD || 2 === arguments.length)
        for (var kD, sD = 0, UD = JD.length; sD < UD; sD++) !kD && sD in JD || (kD || (kD = Array.prototype.slice.call(JD, 0, sD)), kD[sD] = JD[sD]);
      return DD.concat(kD || Array.prototype.slice.call(JD))
    }
    Object.create;
    "function" === typeof SuppressedError && SuppressedError;
    var zD = new Map([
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
      ["au", "application/vnd.ms-outlook"]
    ]);

    function jD(DD, JD) {
      var FD = function(DD) {
        var JD = DD.name;
        if (JD && -1 !== JD.lastIndexOf(".") && !DD.type) {
          var FD = JD.split(".").pop().toLowerCase(),
            kD = zD.get(FD);
          kD && Object.defineProperty(DD, "type", {
            value: kD,
            writable: !1,
            configurable: !1,
            enumerable: !0
          })
        }
        return DD
      }(DD);
      if ("string" !== typeof FD.path) {
        var kD = DD.webkitRelativePath;
        Object.defineProperty(FD, "path", {
          value: "string" === typeof JD ? JD : "string" === typeof kD && kD.length > 0 ? kD : DD.name,
          writable: !1,
          configurable: !1,
          enumerable: !0
        })
      }
      return FD
    }
    var tD = [".DS_Store", "Thumbs.db"];

    function eD(DD) {
      return "object" === typeof DD && null !== DD
    }

    function yD(DD) {
      return BD(DD.target.files).map((function(DD) {
        return jD(DD)
      }))
    }

    function hD(DD) {
      return xD(this, void 0, void 0, (function() {
        return dD(this, (function(JD) {
          switch (JD.label) {
            case 0:
              return [4, Promise.all(DD.map((function(DD) {
                return DD.getFile()
              })))];
            case 1:
              return [2, JD.sent().map((function(DD) {
                return jD(DD)
              }))]
          }
        }))
      }))
    }

    function rD(DD, JD) {
      return xD(this, void 0, void 0, (function() {
        var FD;
        return dD(this, (function(kD) {
          switch (kD.label) {
            case 0:
              return DD.items ? (FD = BD(DD.items).filter((function(DD) {
                return "file" === DD.kind
              })), "drop" !== JD ? [2, FD] : [4, Promise.all(FD.map(LD))]) : [3, 2];
            case 1:
              return [2, GD(SD(kD.sent()))];
            case 2:
              return [2, GD(BD(DD.files).map((function(DD) {
                return jD(DD)
              })))]
          }
        }))
      }))
    }

    function GD(DD) {
      return DD.filter((function(DD) {
        return -1 === tD.indexOf(DD.name)
      }))
    }

    function BD(DD) {
      if (null === DD) return [];
      for (var JD = [], FD = 0; FD < DD.length; FD++) {
        var kD = DD[FD];
        JD.push(kD)
      }
      return JD
    }

    function LD(DD) {
      if ("function" !== typeof DD.webkitGetAsEntry) return fD(DD);
      var JD = DD.webkitGetAsEntry();
      return JD && JD.isDirectory ? qD(JD) : fD(DD)
    }

    function SD(DD) {
      return DD.reduce((function(DD, JD) {
        return pD(pD([], uD(DD), !1), uD(Array.isArray(JD) ? SD(JD) : [JD]), !1)
      }), [])
    }

    function fD(DD) {
      var JD = DD.getAsFile();
      if (!JD) return Promise.reject("".concat(DD, " is not a File"));
      var FD = jD(JD);
      return Promise.resolve(FD)
    }

    function nD(DD) {
      return xD(this, void 0, void 0, (function() {
        return dD(this, (function(JD) {
          return [2, DD.isDirectory ? qD(DD) : ID(DD)]
        }))
      }))
    }

    function qD(DD) {
      var JD = DD.createReader();
      return new Promise((function(DD, FD) {
        var kD = [];
        ! function sD() {
          var UD = this;
          JD.readEntries((function(JD) {
            return xD(UD, void 0, void 0, (function() {
              var UD, xD, uD;
              return dD(this, (function(dD) {
                switch (dD.label) {
                  case 0:
                    if (JD.length) return [3, 5];
                    dD.label = 1;
                  case 1:
                    return dD.trys.push([1, 3, , 4]), [4, Promise.all(kD)];
                  case 2:
                    return UD = dD.sent(), DD(UD), [3, 4];
                  case 3:
                    return xD = dD.sent(), FD(xD), [3, 4];
                  case 4:
                    return [3, 6];
                  case 5:
                    uD = Promise.all(JD.map(nD)), kD.push(uD), sD(), dD.label = 6;
                  case 6:
                    return [2]
                }
              }))
            }))
          }), (function(DD) {
            FD(DD)
          }))
        }()
      }))
    }

    function ID(DD) {
      return xD(this, void 0, void 0, (function() {
        return dD(this, (function(JD) {
          return [2, new Promise((function(JD, FD) {
            DD.file((function(FD) {
              var kD = jD(FD, DD.fullPath);
              JD(kD)
            }), (function(DD) {
              FD(DD)
            }))
          }))]
        }))
      }))
    }
    var cD = FD(7742);

    function CD(DD) {
      return function(DD) {
        if (Array.isArray(DD)) return mD(DD)
      }(DD) || function(DD) {
        if ("undefined" !== typeof Symbol && null != DD[Symbol.iterator] || null != DD["@@iterator"]) return Array.from(DD)
      }(DD) || iD(DD) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function ZD(DD, JD) {
      var FD = Object.keys(DD);
      if (Object.getOwnPropertySymbols) {
        var kD = Object.getOwnPropertySymbols(DD);
        JD && (kD = kD.filter((function(JD) {
          return Object.getOwnPropertyDescriptor(DD, JD).enumerable
        }))), FD.push.apply(FD, kD)
      }
      return FD
    }

    function VD(DD) {
      for (var JD = 1; JD < arguments.length; JD++) {
        var FD = null != arguments[JD] ? arguments[JD] : {};
        JD % 2 ? ZD(Object(FD), !0).forEach((function(JD) {
          bD(DD, JD, FD[JD])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(DD, Object.getOwnPropertyDescriptors(FD)) : ZD(Object(FD)).forEach((function(JD) {
          Object.defineProperty(DD, JD, Object.getOwnPropertyDescriptor(FD, JD))
        }))
      }
      return DD
    }

    function bD(DD, JD, FD) {
      return JD in DD ? Object.defineProperty(DD, JD, {
        value: FD,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : DD[JD] = FD, DD
    }

    function TD(DD, JD) {
      return function(DD) {
        if (Array.isArray(DD)) return DD
      }(DD) || function(DD, JD) {
        var FD = null == DD ? null : "undefined" !== typeof Symbol && DD[Symbol.iterator] || DD["@@iterator"];
        if (null == FD) return;
        var kD, sD, UD = [],
          xD = !0,
          dD = !1;
        try {
          for (FD = FD.call(DD); !(xD = (kD = FD.next()).done) && (UD.push(kD.value), !JD || UD.length !== JD); xD = !0);
        } catch (uD) {
          dD = !0, sD = uD
        } finally {
          try {
            xD || null == FD.return || FD.return()
          } finally {
            if (dD) throw sD
          }
        }
        return UD
      }(DD, JD) || iD(DD, JD) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function iD(DD, JD) {
      if (DD) {
        if ("string" === typeof DD) return mD(DD, JD);
        var FD = Object.prototype.toString.call(DD).slice(8, -1);
        return "Object" === FD && DD.constructor && (FD = DD.constructor.name), "Map" === FD || "Set" === FD ? Array.from(DD) : "Arguments" === FD || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(FD) ? mD(DD, JD) : void 0
      }
    }

    function mD(DD, JD) {
      (null == JD || JD > DD.length) && (JD = DD.length);
      for (var FD = 0, kD = new Array(JD); FD < JD; FD++) kD[FD] = DD[FD];
      return kD
    }
    var KD = "file-invalid-type",
      ED = "file-too-large",
      YD = "file-too-small",
      MD = "too-many-files",
      ND = function(DD) {
        DD = Array.isArray(DD) && 1 === DD.length ? DD[0] : DD;
        var JD = Array.isArray(DD) ? "one of ".concat(DD.join(", ")) : DD;
        return {
          code: KD,
          message: "File type must be ".concat(JD)
        }
      },
      aD = function(DD) {
        return {
          code: ED,
          message: "File is larger than ".concat(DD, " ").concat(1 === DD ? "byte" : "bytes")
        }
      },
      RD = function(DD) {
        return {
          code: YD,
          message: "File is smaller than ".concat(DD, " ").concat(1 === DD ? "byte" : "bytes")
        }
      },
      HD = {
        code: MD,
        message: "Too many files"
      };

    function oD(DD, JD) {
      var FD = "application/x-moz-file" === DD.type || (0, cD.c)(DD, JD);
      return [FD, FD ? null : ND(JD)]
    }

    function gD(DD, JD, FD) {
      if (vD(DD.size))
        if (vD(JD) && vD(FD)) {
          if (DD.size > FD) return [!1, aD(FD)];
          if (DD.size < JD) return [!1, RD(JD)]
        } else {
          if (vD(JD) && DD.size < JD) return [!1, RD(JD)];
          if (vD(FD) && DD.size > FD) return [!1, aD(FD)]
        } return [!0, null]
    }

    function vD(DD) {
      return void 0 !== DD && null !== DD
    }

    function PD(DD) {
      return "function" === typeof DD.isPropagationStopped ? DD.isPropagationStopped() : "undefined" !== typeof DD.cancelBubble && DD.cancelBubble
    }

    function lD(DD) {
      return DD.dataTransfer ? Array.prototype.some.call(DD.dataTransfer.types, (function(DD) {
        return "Files" === DD || "application/x-moz-file" === DD
      })) : !!DD.target && !!DD.target.files
    }

    function OD(DD) {
      DD.preventDefault()
    }

    function QD() {
      for (var DD = arguments.length, JD = new Array(DD), FD = 0; FD < DD; FD++) JD[FD] = arguments[FD];
      return function(DD) {
        for (var FD = arguments.length, kD = new Array(FD > 1 ? FD - 1 : 0), sD = 1; sD < FD; sD++) kD[sD - 1] = arguments[sD];
        return JD.some((function(JD) {
          return !PD(DD) && JD && JD.apply(void 0, [DD].concat(kD)), PD(DD)
        }))
      }
    }

    function XD(DD) {
      return "audio/*" === DD || "video/*" === DD || "image/*" === DD || "text/*" === DD || /\w+\/[-+.\w]+/g.test(DD)
    }

    function wD(DD) {
      return /^.*\.[\w]+$/.test(DD)
    }
    var WD = ["children"],
      AD = ["open"],
      DJ = ["refKey", "role", "onKeyDown", "onFocus", "onBlur", "onClick", "onDragEnter", "onDragOver", "onDragLeave", "onDrop"],
      JJ = ["refKey", "onChange", "onClick"];

    function FJ(DD) {
      return function(DD) {
        if (Array.isArray(DD)) return UJ(DD)
      }(DD) || function(DD) {
        if ("undefined" !== typeof Symbol && null != DD[Symbol.iterator] || null != DD["@@iterator"]) return Array.from(DD)
      }(DD) || sJ(DD) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function kJ(DD, JD) {
      return function(DD) {
        if (Array.isArray(DD)) return DD
      }(DD) || function(DD, JD) {
        var FD = null == DD ? null : "undefined" !== typeof Symbol && DD[Symbol.iterator] || DD["@@iterator"];
        if (null == FD) return;
        var kD, sD, UD = [],
          xD = !0,
          dD = !1;
        try {
          for (FD = FD.call(DD); !(xD = (kD = FD.next()).done) && (UD.push(kD.value), !JD || UD.length !== JD); xD = !0);
        } catch (uD) {
          dD = !0, sD = uD
        } finally {
          try {
            xD || null == FD.return || FD.return()
          } finally {
            if (dD) throw sD
          }
        }
        return UD
      }(DD, JD) || sJ(DD, JD) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function sJ(DD, JD) {
      if (DD) {
        if ("string" === typeof DD) return UJ(DD, JD);
        var FD = Object.prototype.toString.call(DD).slice(8, -1);
        return "Object" === FD && DD.constructor && (FD = DD.constructor.name), "Map" === FD || "Set" === FD ? Array.from(DD) : "Arguments" === FD || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(FD) ? UJ(DD, JD) : void 0
      }
    }

    function UJ(DD, JD) {
      (null == JD || JD > DD.length) && (JD = DD.length);
      for (var FD = 0, kD = new Array(JD); FD < JD; FD++) kD[FD] = DD[FD];
      return kD
    }

    function xJ(DD, JD) {
      var FD = Object.keys(DD);
      if (Object.getOwnPropertySymbols) {
        var kD = Object.getOwnPropertySymbols(DD);
        JD && (kD = kD.filter((function(JD) {
          return Object.getOwnPropertyDescriptor(DD, JD).enumerable
        }))), FD.push.apply(FD, kD)
      }
      return FD
    }

    function dJ(DD) {
      for (var JD = 1; JD < arguments.length; JD++) {
        var FD = null != arguments[JD] ? arguments[JD] : {};
        JD % 2 ? xJ(Object(FD), !0).forEach((function(JD) {
          uJ(DD, JD, FD[JD])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(DD, Object.getOwnPropertyDescriptors(FD)) : xJ(Object(FD)).forEach((function(JD) {
          Object.defineProperty(DD, JD, Object.getOwnPropertyDescriptor(FD, JD))
        }))
      }
      return DD
    }

    function uJ(DD, JD, FD) {
      return JD in DD ? Object.defineProperty(DD, JD, {
        value: FD,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : DD[JD] = FD, DD
    }

    function pJ(DD, JD) {
      if (null == DD) return {};
      var FD, kD, sD = function(DD, JD) {
        if (null == DD) return {};
        var FD, kD, sD = {},
          UD = Object.keys(DD);
        for (kD = 0; kD < UD.length; kD++) FD = UD[kD], JD.indexOf(FD) >= 0 || (sD[FD] = DD[FD]);
        return sD
      }(DD, JD);
      if (Object.getOwnPropertySymbols) {
        var UD = Object.getOwnPropertySymbols(DD);
        for (kD = 0; kD < UD.length; kD++) FD = UD[kD], JD.indexOf(FD) >= 0 || Object.prototype.propertyIsEnumerable.call(DD, FD) && (sD[FD] = DD[FD])
      }
      return sD
    }
    var zJ = (0, kD.forwardRef)((function(DD, JD) {
      var FD = DD.children,
        sD = eJ(pJ(DD, WD)),
        UD = sD.open,
        xD = pJ(sD, AD);
      return (0, kD.useImperativeHandle)(JD, (function() {
        return {
          open: UD
        }
      }), [UD]), kD.createElement(kD.Fragment, null, FD(dJ(dJ({}, xD), {}, {
        open: UD
      })))
    }));
    zJ.displayName = "Dropzone";
    var jJ = {
      disabled: !1,
      getFilesFromEvent: function(DD) {
        return xD(this, void 0, void 0, (function() {
          return dD(this, (function(JD) {
            return eD(DD) && eD(DD.dataTransfer) ? [2, rD(DD.dataTransfer, DD.type)] : function(DD) {
              return eD(DD) && eD(DD.target)
            }(DD) ? [2, yD(DD)] : Array.isArray(DD) && DD.every((function(DD) {
              return "getFile" in DD && "function" === typeof DD.getFile
            })) ? [2, hD(DD)] : [2, []]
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
    zJ.defaultProps = jJ, zJ.propTypes = {
      children: UD().func,
      accept: UD().objectOf(UD().arrayOf(UD().string)),
      multiple: UD().bool,
      preventDropOnDocument: UD().bool,
      noClick: UD().bool,
      noKeyboard: UD().bool,
      noDrag: UD().bool,
      noDragEventsBubbling: UD().bool,
      minSize: UD().number,
      maxSize: UD().number,
      maxFiles: UD().number,
      disabled: UD().bool,
      getFilesFromEvent: UD().func,
      onFileDialogCancel: UD().func,
      onFileDialogOpen: UD().func,
      useFsAccessApi: UD().bool,
      autoFocus: UD().bool,
      onDragEnter: UD().func,
      onDragLeave: UD().func,
      onDragOver: UD().func,
      onDrop: UD().func,
      onDropAccepted: UD().func,
      onDropRejected: UD().func,
      onError: UD().func,
      validator: UD().func
    };
    var tJ = {
      gC: !1,
      isFileDialogActive: !1,
      isDragActive: !1,
      isDragAccept: !1,
      isDragReject: !1,
      acceptedFiles: [],
      fileRejections: []
    };

    function eJ() {
      var DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        JD = dJ(dJ({}, jJ), DD),
        FD = JD.accept,
        sD = JD.disabled,
        UD = JD.getFilesFromEvent,
        xD = JD.maxSize,
        dD = JD.minSize,
        uD = JD.multiple,
        pD = JD.maxFiles,
        zD = JD.onDragEnter,
        jD = JD.onDragLeave,
        tD = JD.onDragOver,
        eD = JD.onDrop,
        yD = JD.onDropAccepted,
        hD = JD.onDropRejected,
        rD = JD.onFileDialogCancel,
        GD = JD.onFileDialogOpen,
        BD = JD.useFsAccessApi,
        LD = JD.autoFocus,
        SD = JD.preventDropOnDocument,
        fD = JD.noClick,
        nD = JD.noKeyboard,
        qD = JD.noDrag,
        ID = JD.noDragEventsBubbling,
        cD = JD.onError,
        ZD = JD.validator,
        iD = (0, kD.useMemo)((function() {
          return function(DD) {
            if (vD(DD)) return Object.entries(DD).reduce((function(DD, JD) {
              var FD = TD(JD, 2),
                kD = FD[0],
                sD = FD[1];
              return [].concat(CD(DD), [kD], CD(sD))
            }), []).filter((function(DD) {
              return XD(DD) || wD(DD)
            })).join(",")
          }(FD)
        }), [FD]),
        mD = (0, kD.useMemo)((function() {
          return function(DD) {
            return vD(DD) ? [{
              description: "Files",
              accept: Object.entries(DD).filter((function(DD) {
                var JD = TD(DD, 2),
                  FD = JD[0],
                  kD = JD[1],
                  sD = !0;
                return XD(FD) || (console.warn('Skipped "'.concat(FD, '" because it is not a valid MIME type. Check https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types/Common_types for a list of valid MIME types.')), sD = !1), Array.isArray(kD) && kD.every(wD) || (console.warn('Skipped "'.concat(FD, '" because an invalid file extension was provided.')), sD = !1), sD
              })).reduce((function(DD, JD) {
                var FD = TD(JD, 2),
                  kD = FD[0],
                  sD = FD[1];
                return VD(VD({}, DD), {}, bD({}, kD, sD))
              }), {})
            }] : DD
          }(FD)
        }), [FD]),
        KD = (0, kD.useMemo)((function() {
          return "function" === typeof GD ? GD : hJ
        }), [GD]),
        ED = (0, kD.useMemo)((function() {
          return "function" === typeof rD ? rD : hJ
        }), [rD]),
        YD = (0, kD.useRef)(null),
        MD = (0, kD.useRef)(null),
        ND = kJ((0, kD.useReducer)(yJ, tJ), 2),
        aD = ND[0],
        RD = ND[1],
        WD = aD.gC,
        AD = aD.isFileDialogActive,
        sJ = (0, kD.useRef)("undefined" !== typeof window && window.isSecureContext && BD && "showOpenFilePicker" in window),
        UJ = function() {
          !sJ.current && AD && setTimeout((function() {
            MD.current && (MD.current.files.length || (RD({
              type: "closeDialog"
            }), ED()))
          }), 300)
        };
      (0, kD.useEffect)((function() {
        return window.addEventListener("focus", UJ, !1),
          function() {
            window.removeEventListener("focus", UJ, !1)
          }
      }), [MD, AD, ED, sJ]);
      var xJ = (0, kD.useRef)([]),
        zJ = function(DD) {
          YD.current && YD.current.contains(DD.target) || (DD.preventDefault(), xJ.current = [])
        };
      (0, kD.useEffect)((function() {
        return SD && (document.addEventListener("dragover", OD, !1), document.addEventListener("drop", zJ, !1)),
          function() {
            SD && (document.removeEventListener("dragover", OD), document.removeEventListener("drop", zJ))
          }
      }), [YD, SD]), (0, kD.useEffect)((function() {
        return !sD && LD && YD.current && YD.current.focus(),
          function() {}
      }), [YD, LD, sD]);
      var eJ = (0, kD.useCallback)((function(DD) {
          cD ? cD(DD) : console.error(DD)
        }), [cD]),
        rJ = (0, kD.useCallback)((function(DD) {
          DD.preventDefault(), DD.persist(), bJ(DD), xJ.current = [].concat(FJ(xJ.current), [DD.target]), lD(DD) && Promise.resolve(UD(DD)).then((function(JD) {
            if (!PD(DD) || ID) {
              var FD = JD.length,
                kD = FD > 0 && function(DD) {
                  var JD = DD.files,
                    FD = DD.accept,
                    kD = DD.minSize,
                    sD = DD.maxSize,
                    UD = DD.multiple,
                    xD = DD.maxFiles,
                    dD = DD.validator;
                  return !(!UD && JD.length > 1 || UD && xD >= 1 && JD.length > xD) && JD.every((function(DD) {
                    var JD = TD(oD(DD, FD), 1)[0],
                      UD = TD(gD(DD, kD, sD), 1)[0],
                      xD = dD ? dD(DD) : null;
                    return JD && UD && !xD
                  }))
                }({
                  files: JD,
                  accept: iD,
                  minSize: dD,
                  maxSize: xD,
                  multiple: uD,
                  maxFiles: pD,
                  validator: ZD
                });
              RD({
                isDragAccept: kD,
                isDragReject: FD > 0 && !kD,
                isDragActive: !0,
                type: "setDraggedFiles"
              }), zD && zD(DD)
            }
          })).catch((function(DD) {
            return eJ(DD)
          }))
        }), [UD, zD, eJ, ID, iD, dD, xD, uD, pD, ZD]),
        GJ = (0, kD.useCallback)((function(DD) {
          DD.preventDefault(), DD.persist(), bJ(DD);
          var JD = lD(DD);
          if (JD && DD.dataTransfer) try {
            DD.dataTransfer.dropEffect = "copy"
          } catch (FD) {}
          return JD && tD && tD(DD), !1
        }), [tD, ID]),
        BJ = (0, kD.useCallback)((function(DD) {
          DD.preventDefault(), DD.persist(), bJ(DD);
          var JD = xJ.current.filter((function(DD) {
              return YD.current && YD.current.contains(DD)
            })),
            FD = JD.indexOf(DD.target); - 1 !== FD && JD.splice(FD, 1), xJ.current = JD, JD.length > 0 || (RD({
            type: "setDraggedFiles",
            isDragActive: !1,
            isDragAccept: !1,
            isDragReject: !1
          }), lD(DD) && jD && jD(DD))
        }), [YD, jD, ID]),
        LJ = (0, kD.useCallback)((function(DD, JD) {
          var FD = [],
            kD = [];
          DD.forEach((function(DD) {
            var JD = kJ(oD(DD, iD), 2),
              sD = JD[0],
              UD = JD[1],
              uD = kJ(gD(DD, dD, xD), 2),
              pD = uD[0],
              zD = uD[1],
              jD = ZD ? ZD(DD) : null;
            if (sD && pD && !jD) FD.push(DD);
            else {
              var tD = [UD, zD];
              jD && (tD = tD.concat(jD)), kD.push({
                file: DD,
                errors: tD.filter((function(DD) {
                  return DD
                }))
              })
            }
          })), (!uD && FD.length > 1 || uD && pD >= 1 && FD.length > pD) && (FD.forEach((function(DD) {
            kD.push({
              file: DD,
              errors: [HD]
            })
          })), FD.splice(0)), RD({
            acceptedFiles: FD,
            fileRejections: kD,
            type: "setFiles"
          }), eD && eD(FD, kD, JD), kD.length > 0 && hD && hD(kD, JD), FD.length > 0 && yD && yD(FD, JD)
        }), [RD, uD, iD, dD, xD, pD, eD, yD, hD, ZD]),
        SJ = (0, kD.useCallback)((function(DD) {
          DD.preventDefault(), DD.persist(), bJ(DD), xJ.current = [], lD(DD) && Promise.resolve(UD(DD)).then((function(JD) {
            PD(DD) && !ID || LJ(JD, DD)
          })).catch((function(DD) {
            return eJ(DD)
          })), RD({
            type: "reset"
          })
        }), [UD, LJ, eJ, ID]),
        fJ = (0, kD.useCallback)((function() {
          if (sJ.current) {
            RD({
              type: "openDialog"
            }), KD();
            var DD = {
              multiple: uD,
              types: mD
            };
            window.showOpenFilePicker(DD).then((function(DD) {
              return UD(DD)
            })).then((function(DD) {
              LJ(DD, null), RD({
                type: "closeDialog"
              })
            })).catch((function(DD) {
              var JD;
              (JD = DD) instanceof DOMException && ("AbortError" === JD.name || JD.code === JD.ABORT_ERR) ? (ED(DD), RD({
                type: "closeDialog"
              })) : ! function(DD) {
                return DD instanceof DOMException && ("SecurityError" === DD.name || DD.code === DD.SECURITY_ERR)
              }(DD) ? eJ(DD) : (sJ.current = !1, MD.current ? (MD.current.value = null, MD.current.click()) : eJ(new Error("Cannot open the file picker because the https://developer.mozilla.org/en-US/docs/Web/API/File_System_Access_API is not supported and no <input> was provided.")))
            }))
          } else MD.current && (RD({
            type: "openDialog"
          }), KD(), MD.current.value = null, MD.current.click())
        }), [RD, KD, ED, BD, LJ, eJ, mD, uD]),
        nJ = (0, kD.useCallback)((function(DD) {
          YD.current && YD.current.isEqualNode(DD.target) && (" " !== DD.key && "Enter" !== DD.key && 32 !== DD.keyCode && 13 !== DD.keyCode || (DD.preventDefault(), fJ()))
        }), [YD, fJ]),
        qJ = (0, kD.useCallback)((function() {
          RD({
            type: "focus"
          })
        }), []),
        IJ = (0, kD.useCallback)((function() {
          RD({
            type: "blur"
          })
        }), []),
        cJ = (0, kD.useCallback)((function() {
          fD || (! function() {
            var DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window.navigator.userAgent;
            return function(DD) {
              return -1 !== DD.indexOf("MSIE") || -1 !== DD.indexOf("Trident/")
            }(DD) || function(DD) {
              return -1 !== DD.indexOf("Edge/")
            }(DD)
          }() ? fJ() : setTimeout(fJ, 0))
        }), [fD, fJ]),
        CJ = function(DD) {
          return sD ? null : DD
        },
        ZJ = function(DD) {
          return nD ? null : CJ(DD)
        },
        VJ = function(DD) {
          return qD ? null : CJ(DD)
        },
        bJ = function(DD) {
          ID && DD.stopPropagation()
        },
        TJ = (0, kD.useMemo)((function() {
          return function() {
            var DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
              JD = DD.refKey,
              FD = void 0 === JD ? "ref" : JD,
              kD = DD.role,
              UD = DD.onKeyDown,
              xD = DD.onFocus,
              dD = DD.onBlur,
              uD = DD.onClick,
              pD = DD.onDragEnter,
              zD = DD.onDragOver,
              jD = DD.onDragLeave,
              tD = DD.onDrop,
              eD = pJ(DD, DJ);
            return dJ(dJ(uJ({
              onKeyDown: ZJ(QD(UD, nJ)),
              onFocus: ZJ(QD(xD, qJ)),
              onBlur: ZJ(QD(dD, IJ)),
              onClick: CJ(QD(uD, cJ)),
              onDragEnter: VJ(QD(pD, rJ)),
              onDragOver: VJ(QD(zD, GJ)),
              onDragLeave: VJ(QD(jD, BJ)),
              onDrop: VJ(QD(tD, SJ)),
              role: "string" === typeof kD && "" !== kD ? kD : "presentation"
            }, FD, YD), sD || nD ? {} : {
              tabIndex: 0
            }), eD)
          }
        }), [YD, nJ, qJ, IJ, cJ, rJ, GJ, BJ, SJ, nD, qD, sD]),
        iJ = (0, kD.useCallback)((function(DD) {
          DD.stopPropagation()
        }), []),
        mJ = (0, kD.useMemo)((function() {
          return function() {
            var DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
              JD = DD.refKey,
              FD = void 0 === JD ? "ref" : JD,
              kD = DD.onChange,
              sD = DD.onClick,
              UD = pJ(DD, JJ);
            return dJ(dJ({}, uJ({
              accept: iD,
              multiple: uD,
              type: "file",
              style: {
                display: "none"
              },
              onChange: CJ(QD(kD, SJ)),
              onClick: CJ(QD(sD, iJ)),
              tabIndex: -1
            }, FD, MD)), UD)
          }
        }), [MD, FD, uD, SJ, sD]);
      return dJ(dJ({}, aD), {}, {
        gC: WD && !sD,
        getRootProps: TJ,
        getInputProps: mJ,
        rootRef: YD,
        inputRef: MD,
        open: CJ(fJ)
      })
    }

    function yJ(DD, JD) {
      switch (JD.type) {
        case "focus":
          return dJ(dJ({}, DD), {}, {
            gC: !0
          });
        case "blur":
          return dJ(dJ({}, DD), {}, {
            gC: !1
          });
        case "openDialog":
          return dJ(dJ({}, tJ), {}, {
            isFileDialogActive: !0
          });
        case "closeDialog":
          return dJ(dJ({}, DD), {}, {
            isFileDialogActive: !1
          });
        case "setDraggedFiles":
          return dJ(dJ({}, DD), {}, {
            isDragActive: JD.isDragActive,
            isDragAccept: JD.isDragAccept,
            isDragReject: JD.isDragReject
          });
        case "setFiles":
          return dJ(dJ({}, DD), {}, {
            acceptedFiles: JD.acceptedFiles,
            fileRejections: JD.fileRejections
          });
        case "reset":
          return dJ({}, tJ);
        default:
          return DD
      }
    }

    function hJ() {}
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);