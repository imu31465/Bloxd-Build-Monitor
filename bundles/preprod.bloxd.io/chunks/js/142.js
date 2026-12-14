export const id = 142;
export const ids = [142];
export const modules = {
  7445: (TT, wT) => {
    wT.e = function(TT, wT) {
      if (TT && wT) {
        var NT = Array.isArray(wT) ? wT : wT.split(","),
          dT = TT.name || "",
          yT = (TT.type || "").toLowerCase(),
          rT = yT.replace(/\/.*$/, "");
        return NT.some((function(TT) {
          var wT = TT.trim().toLowerCase();
          return "." === wT.charAt(0) ? dT.toLowerCase().endsWith(wT) : wT.endsWith("/*") ? rT === wT.replace(/\/.*$/, "") : yT === wT
        }))
      }
      return !0
    }
  },
  7414: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => Ww
    });
    var dT = NT(78),
      yT = NT(7422),
      rT = NT.n(yT);

    function xT(TT, wT, NT, dT) {
      return new(NT || (NT = Promise))((function(yT, rT) {
        function xT(TT) {
          try {
            GT(dT.next(TT))
          } catch (wT) {
            rT(wT)
          }
        }

        function YT(TT) {
          try {
            GT(dT.throw(TT))
          } catch (wT) {
            rT(wT)
          }
        }

        function GT(TT) {
          var wT;
          TT.done ? yT(TT.value) : (wT = TT.value, wT instanceof NT ? wT : new NT((function(TT) {
            TT(wT)
          }))).then(xT, YT)
        }
        GT((dT = dT.apply(TT, wT || [])).next())
      }))
    }

    function YT(TT, wT) {
      var NT, dT, yT, rT, xT = {
        label: 0,
        sent: function() {
          if (1 & yT[0]) throw yT[1];
          return yT[1]
        },
        trys: [],
        ops: []
      };
      return rT = {
        next: YT(0),
        throw: YT(1),
        return: YT(2)
      }, "function" === typeof Symbol && (rT[Symbol.iterator] = function() {
        return this
      }), rT;

      function YT(YT) {
        return function(GT) {
          return function(YT) {
            if (NT) throw new TypeError("Generator is already executing.");
            for (; rT && (rT = 0, YT[0] && (xT = 0)), xT;) try {
              if (NT = 1, dT && (yT = 2 & YT[0] ? dT.return : YT[0] ? dT.throw || ((yT = dT.return) && yT.call(dT), 0) : dT.next) && !(yT = yT.call(dT, YT[1])).done) return yT;
              switch (dT = 0, yT && (YT = [2 & YT[0], yT.value]), YT[0]) {
                case 0:
                case 1:
                  yT = YT;
                  break;
                case 4:
                  return xT.label++, {
                    value: YT[1],
                    done: !1
                  };
                case 5:
                  xT.label++, dT = YT[1], YT = [0];
                  continue;
                case 7:
                  YT = xT.ops.pop(), xT.trys.pop();
                  continue;
                default:
                  if (!(yT = (yT = xT.trys).length > 0 && yT[yT.length - 1]) && (6 === YT[0] || 2 === YT[0])) {
                    xT = 0;
                    continue
                  }
                  if (3 === YT[0] && (!yT || YT[1] > yT[0] && YT[1] < yT[3])) {
                    xT.label = YT[1];
                    break
                  }
                  if (6 === YT[0] && xT.label < yT[1]) {
                    xT.label = yT[1], yT = YT;
                    break
                  }
                  if (yT && xT.label < yT[2]) {
                    xT.label = yT[2], xT.ops.push(YT);
                    break
                  }
                  yT[2] && xT.ops.pop(), xT.trys.pop();
                  continue
              }
              YT = wT.call(TT, xT)
            } catch (GT) {
              YT = [6, GT], dT = 0
            } finally {
              NT = yT = 0
            }
            if (5 & YT[0]) throw YT[1];
            return {
              value: YT[0] ? YT[1] : void 0,
              done: !0
            }
          }([YT, GT])
        }
      }
    }
    Object.create;

    function GT(TT, wT) {
      var NT = "function" === typeof Symbol && TT[Symbol.iterator];
      if (!NT) return TT;
      var dT, yT, rT = NT.call(TT),
        xT = [];
      try {
        for (;
          (void 0 === wT || wT-- > 0) && !(dT = rT.next()).done;) xT.push(dT.value)
      } catch (YT) {
        yT = {
          error: YT
        }
      } finally {
        try {
          dT && !dT.done && (NT = rT.return) && NT.call(rT)
        } finally {
          if (yT) throw yT.error
        }
      }
      return xT
    }

    function oT(TT, wT, NT) {
      if (NT || 2 === arguments.length)
        for (var dT, yT = 0, rT = wT.length; yT < rT; yT++) !dT && yT in wT || (dT || (dT = Array.prototype.slice.call(wT, 0, yT)), dT[yT] = wT[yT]);
      return TT.concat(dT || Array.prototype.slice.call(wT))
    }
    Object.create;
    "function" === typeof SuppressedError && SuppressedError;
    var VT = new Map([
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
      ["BV", "application/vnd.ms-outlook"]
    ]);

    function hT(TT, wT) {
      var NT = function(TT) {
        var wT = TT.name;
        if (wT && -1 !== wT.lastIndexOf(".") && !TT.type) {
          var NT = wT.split(".").pop().toLowerCase(),
            dT = VT.get(NT);
          dT && Object.defineProperty(TT, "type", {
            value: dT,
            writable: !1,
            configurable: !1,
            enumerable: !0
          })
        }
        return TT
      }(TT);
      if ("string" !== typeof NT.path) {
        var dT = TT.webkitRelativePath;
        Object.defineProperty(NT, "path", {
          value: "string" === typeof wT ? wT : "string" === typeof dT && dT.length > 0 ? dT : TT.name,
          writable: !1,
          configurable: !1,
          enumerable: !0
        })
      }
      return NT
    }
    var mT = [".DS_Store", "Thumbs.db"];

    function WT(TT) {
      return "object" === typeof TT && null !== TT
    }

    function BT(TT) {
      return AT(TT.target.files).map((function(TT) {
        return hT(TT)
      }))
    }

    function FT(TT) {
      return xT(this, void 0, void 0, (function() {
        return YT(this, (function(wT) {
          switch (wT.label) {
            case 0:
              return [4, Promise.all(TT.map((function(TT) {
                return TT.getFile()
              })))];
            case 1:
              return [2, wT.sent().map((function(TT) {
                return hT(TT)
              }))]
          }
        }))
      }))
    }

    function RT(TT, wT) {
      return xT(this, void 0, void 0, (function() {
        var NT;
        return YT(this, (function(dT) {
          switch (dT.label) {
            case 0:
              return TT.items ? (NT = AT(TT.items).filter((function(TT) {
                return "file" === TT.kind
              })), "drop" !== wT ? [2, NT] : [4, Promise.all(NT.map(DT))]) : [3, 2];
            case 1:
              return [2, ST(MT(dT.sent()))];
            case 2:
              return [2, ST(AT(TT.files).map((function(TT) {
                return hT(TT)
              })))]
          }
        }))
      }))
    }

    function ST(TT) {
      return TT.filter((function(TT) {
        return -1 === mT.indexOf(TT.name)
      }))
    }

    function AT(TT) {
      if (null === TT) return [];
      for (var wT = [], NT = 0; NT < TT.length; NT++) {
        var dT = TT[NT];
        wT.push(dT)
      }
      return wT
    }

    function DT(TT) {
      if ("function" !== typeof TT.webkitGetAsEntry) return uT(TT);
      var wT = TT.webkitGetAsEntry();
      return wT && wT.isDirectory ? kT(wT) : uT(TT)
    }

    function MT(TT) {
      return TT.reduce((function(TT, wT) {
        return oT(oT([], GT(TT), !1), GT(Array.isArray(wT) ? MT(wT) : [wT]), !1)
      }), [])
    }

    function uT(TT) {
      var wT = TT.getAsFile();
      if (!wT) return Promise.reject("".concat(TT, " is not a File"));
      var NT = hT(wT);
      return Promise.resolve(NT)
    }

    function fT(TT) {
      return xT(this, void 0, void 0, (function() {
        return YT(this, (function(wT) {
          return [2, TT.isDirectory ? kT(TT) : XT(TT)]
        }))
      }))
    }

    function kT(TT) {
      var wT = TT.createReader();
      return new Promise((function(TT, NT) {
        var dT = [];
        ! function yT() {
          var rT = this;
          wT.readEntries((function(wT) {
            return xT(rT, void 0, void 0, (function() {
              var rT, xT, GT;
              return YT(this, (function(YT) {
                switch (YT.label) {
                  case 0:
                    if (wT.length) return [3, 5];
                    YT.label = 1;
                  case 1:
                    return YT.trys.push([1, 3, , 4]), [4, Promise.all(dT)];
                  case 2:
                    return rT = YT.sent(), TT(rT), [3, 4];
                  case 3:
                    return xT = YT.sent(), NT(xT), [3, 4];
                  case 4:
                    return [3, 6];
                  case 5:
                    GT = Promise.all(wT.map(fT)), dT.push(GT), yT(), YT.label = 6;
                  case 6:
                    return [2]
                }
              }))
            }))
          }), (function(TT) {
            NT(TT)
          }))
        }()
      }))
    }

    function XT(TT) {
      return xT(this, void 0, void 0, (function() {
        return YT(this, (function(wT) {
          return [2, new Promise((function(wT, NT) {
            TT.file((function(NT) {
              var dT = hT(NT, TT.fullPath);
              wT(dT)
            }), (function(TT) {
              NT(TT)
            }))
          }))]
        }))
      }))
    }
    var UT = NT(7445);

    function lT(TT) {
      return function(TT) {
        if (Array.isArray(TT)) return iT(TT)
      }(TT) || function(TT) {
        if ("undefined" !== typeof Symbol && null != TT[Symbol.iterator] || null != TT["@@iterator"]) return Array.from(TT)
      }(TT) || ET(TT) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function bT(TT, wT) {
      var NT = Object.keys(TT);
      if (Object.getOwnPropertySymbols) {
        var dT = Object.getOwnPropertySymbols(TT);
        wT && (dT = dT.filter((function(wT) {
          return Object.getOwnPropertyDescriptor(TT, wT).enumerable
        }))), NT.push.apply(NT, dT)
      }
      return NT
    }

    function gT(TT) {
      for (var wT = 1; wT < arguments.length; wT++) {
        var NT = null != arguments[wT] ? arguments[wT] : {};
        wT % 2 ? bT(Object(NT), !0).forEach((function(wT) {
          eT(TT, wT, NT[wT])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(TT, Object.getOwnPropertyDescriptors(NT)) : bT(Object(NT)).forEach((function(wT) {
          Object.defineProperty(TT, wT, Object.getOwnPropertyDescriptor(NT, wT))
        }))
      }
      return TT
    }

    function eT(TT, wT, NT) {
      return wT in TT ? Object.defineProperty(TT, wT, {
        value: NT,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : TT[wT] = NT, TT
    }

    function LT(TT, wT) {
      return function(TT) {
        if (Array.isArray(TT)) return TT
      }(TT) || function(TT, wT) {
        var NT = null == TT ? null : "undefined" !== typeof Symbol && TT[Symbol.iterator] || TT["@@iterator"];
        if (null == NT) return;
        var dT, yT, rT = [],
          xT = !0,
          YT = !1;
        try {
          for (NT = NT.call(TT); !(xT = (dT = NT.next()).done) && (rT.push(dT.value), !wT || rT.length !== wT); xT = !0);
        } catch (GT) {
          YT = !0, yT = GT
        } finally {
          try {
            xT || null == NT.return || NT.return()
          } finally {
            if (YT) throw yT
          }
        }
        return rT
      }(TT, wT) || ET(TT, wT) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function ET(TT, wT) {
      if (TT) {
        if ("string" === typeof TT) return iT(TT, wT);
        var NT = Object.prototype.toString.call(TT).slice(8, -1);
        return "Object" === NT && TT.constructor && (NT = TT.constructor.name), "Map" === NT || "Set" === NT ? Array.from(TT) : "Arguments" === NT || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(NT) ? iT(TT, wT) : void 0
      }
    }

    function iT(TT, wT) {
      (null == wT || wT > TT.length) && (wT = TT.length);
      for (var NT = 0, dT = new Array(wT); NT < wT; NT++) dT[NT] = TT[NT];
      return dT
    }
    var cT = "file-invalid-type",
      KT = "file-too-large",
      jT = "file-too-small",
      PT = "too-many-files",
      qT = function(TT) {
        TT = Array.isArray(TT) && 1 === TT.length ? TT[0] : TT;
        var wT = Array.isArray(TT) ? "one of ".concat(TT.join(", ")) : TT;
        return {
          code: cT,
          message: "File type must be ".concat(wT)
        }
      },
      zT = function(TT) {
        return {
          code: KT,
          message: "File is larger than ".concat(TT, " ").concat(1 === TT ? "byte" : "bytes")
        }
      },
      sT = function(TT) {
        return {
          code: jT,
          message: "File is smaller than ".concat(TT, " ").concat(1 === TT ? "byte" : "bytes")
        }
      },
      aT = {
        code: PT,
        message: "Too many files"
      };

    function pT(TT, wT) {
      var NT = "application/x-moz-file" === TT.type || (0, UT.e)(TT, wT);
      return [NT, NT ? null : qT(wT)]
    }

    function nT(TT, wT, NT) {
      if (vT(TT.size))
        if (vT(wT) && vT(NT)) {
          if (TT.size > NT) return [!1, zT(NT)];
          if (TT.size < wT) return [!1, sT(wT)]
        } else {
          if (vT(wT) && TT.size < wT) return [!1, sT(wT)];
          if (vT(NT) && TT.size > NT) return [!1, zT(NT)]
        } return [!0, null]
    }

    function vT(TT) {
      return void 0 !== TT && null !== TT
    }

    function JT(TT) {
      return "function" === typeof TT.isPropagationStopped ? TT.isPropagationStopped() : "undefined" !== typeof TT.cancelBubble && TT.cancelBubble
    }

    function OT(TT) {
      return TT.dataTransfer ? Array.prototype.some.call(TT.dataTransfer.types, (function(TT) {
        return "Files" === TT || "application/x-moz-file" === TT
      })) : !!TT.target && !!TT.target.files
    }

    function CT(TT) {
      TT.preventDefault()
    }

    function ZT() {
      for (var TT = arguments.length, wT = new Array(TT), NT = 0; NT < TT; NT++) wT[NT] = arguments[NT];
      return function(TT) {
        for (var NT = arguments.length, dT = new Array(NT > 1 ? NT - 1 : 0), yT = 1; yT < NT; yT++) dT[yT - 1] = arguments[yT];
        return wT.some((function(wT) {
          return !JT(TT) && wT && wT.apply(void 0, [TT].concat(dT)), JT(TT)
        }))
      }
    }

    function IT(TT) {
      return "audio/*" === TT || "video/*" === TT || "image/*" === TT || "text/*" === TT || /\w+\/[-+.\w]+/g.test(TT)
    }

    function tT(TT) {
      return /^.*\.[\w]+$/.test(TT)
    }
    var QT = ["children"],
      HT = ["open"],
      Tw = ["refKey", "role", "onKeyDown", "onFocus", "onBlur", "onClick", "onDragEnter", "onDragOver", "onDragLeave", "onDrop"],
      ww = ["refKey", "onChange", "onClick"];

    function Nw(TT) {
      return function(TT) {
        if (Array.isArray(TT)) return rw(TT)
      }(TT) || function(TT) {
        if ("undefined" !== typeof Symbol && null != TT[Symbol.iterator] || null != TT["@@iterator"]) return Array.from(TT)
      }(TT) || yw(TT) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function dw(TT, wT) {
      return function(TT) {
        if (Array.isArray(TT)) return TT
      }(TT) || function(TT, wT) {
        var NT = null == TT ? null : "undefined" !== typeof Symbol && TT[Symbol.iterator] || TT["@@iterator"];
        if (null == NT) return;
        var dT, yT, rT = [],
          xT = !0,
          YT = !1;
        try {
          for (NT = NT.call(TT); !(xT = (dT = NT.next()).done) && (rT.push(dT.value), !wT || rT.length !== wT); xT = !0);
        } catch (GT) {
          YT = !0, yT = GT
        } finally {
          try {
            xT || null == NT.return || NT.return()
          } finally {
            if (YT) throw yT
          }
        }
        return rT
      }(TT, wT) || yw(TT, wT) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function yw(TT, wT) {
      if (TT) {
        if ("string" === typeof TT) return rw(TT, wT);
        var NT = Object.prototype.toString.call(TT).slice(8, -1);
        return "Object" === NT && TT.constructor && (NT = TT.constructor.name), "Map" === NT || "Set" === NT ? Array.from(TT) : "Arguments" === NT || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(NT) ? rw(TT, wT) : void 0
      }
    }

    function rw(TT, wT) {
      (null == wT || wT > TT.length) && (wT = TT.length);
      for (var NT = 0, dT = new Array(wT); NT < wT; NT++) dT[NT] = TT[NT];
      return dT
    }

    function xw(TT, wT) {
      var NT = Object.keys(TT);
      if (Object.getOwnPropertySymbols) {
        var dT = Object.getOwnPropertySymbols(TT);
        wT && (dT = dT.filter((function(wT) {
          return Object.getOwnPropertyDescriptor(TT, wT).enumerable
        }))), NT.push.apply(NT, dT)
      }
      return NT
    }

    function Yw(TT) {
      for (var wT = 1; wT < arguments.length; wT++) {
        var NT = null != arguments[wT] ? arguments[wT] : {};
        wT % 2 ? xw(Object(NT), !0).forEach((function(wT) {
          Gw(TT, wT, NT[wT])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(TT, Object.getOwnPropertyDescriptors(NT)) : xw(Object(NT)).forEach((function(wT) {
          Object.defineProperty(TT, wT, Object.getOwnPropertyDescriptor(NT, wT))
        }))
      }
      return TT
    }

    function Gw(TT, wT, NT) {
      return wT in TT ? Object.defineProperty(TT, wT, {
        value: NT,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : TT[wT] = NT, TT
    }

    function ow(TT, wT) {
      if (null == TT) return {};
      var NT, dT, yT = function(TT, wT) {
        if (null == TT) return {};
        var NT, dT, yT = {},
          rT = Object.keys(TT);
        for (dT = 0; dT < rT.length; dT++) NT = rT[dT], wT.indexOf(NT) >= 0 || (yT[NT] = TT[NT]);
        return yT
      }(TT, wT);
      if (Object.getOwnPropertySymbols) {
        var rT = Object.getOwnPropertySymbols(TT);
        for (dT = 0; dT < rT.length; dT++) NT = rT[dT], wT.indexOf(NT) >= 0 || Object.prototype.propertyIsEnumerable.call(TT, NT) && (yT[NT] = TT[NT])
      }
      return yT
    }
    var Vw = (0, dT.forwardRef)((function(TT, wT) {
      var NT = TT.children,
        yT = Ww(ow(TT, QT)),
        rT = yT.open,
        xT = ow(yT, HT);
      return (0, dT.useImperativeHandle)(wT, (function() {
        return {
          open: rT
        }
      }), [rT]), dT.createElement(dT.Fragment, null, NT(Yw(Yw({}, xT), {}, {
        open: rT
      })))
    }));
    Vw.displayName = "Dropzone";
    var hw = {
      disabled: !1,
      getFilesFromEvent: function(TT) {
        return xT(this, void 0, void 0, (function() {
          return YT(this, (function(wT) {
            return WT(TT) && WT(TT.dataTransfer) ? [2, RT(TT.dataTransfer, TT.type)] : function(TT) {
              return WT(TT) && WT(TT.target)
            }(TT) ? [2, BT(TT)] : Array.isArray(TT) && TT.every((function(TT) {
              return "getFile" in TT && "function" === typeof TT.getFile
            })) ? [2, FT(TT)] : [2, []]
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
    Vw.defaultProps = hw, Vw.propTypes = {
      children: rT().func,
      accept: rT().objectOf(rT().arrayOf(rT().string)),
      multiple: rT().bool,
      preventDropOnDocument: rT().bool,
      noClick: rT().bool,
      noKeyboard: rT().bool,
      noDrag: rT().bool,
      noDragEventsBubbling: rT().bool,
      minSize: rT().number,
      maxSize: rT().number,
      maxFiles: rT().number,
      disabled: rT().bool,
      getFilesFromEvent: rT().func,
      onFileDialogCancel: rT().func,
      onFileDialogOpen: rT().func,
      useFsAccessApi: rT().bool,
      autoFocus: rT().bool,
      onDragEnter: rT().func,
      onDragLeave: rT().func,
      onDragOver: rT().func,
      onDrop: rT().func,
      onDropAccepted: rT().func,
      onDropRejected: rT().func,
      onError: rT().func,
      validator: rT().func
    };
    var mw = {
      pE: !1,
      isFileDialogActive: !1,
      isDragActive: !1,
      isDragAccept: !1,
      isDragReject: !1,
      acceptedFiles: [],
      fileRejections: []
    };

    function Ww() {
      var TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        wT = Yw(Yw({}, hw), TT),
        NT = wT.accept,
        yT = wT.disabled,
        rT = wT.getFilesFromEvent,
        xT = wT.maxSize,
        YT = wT.minSize,
        GT = wT.multiple,
        oT = wT.maxFiles,
        VT = wT.onDragEnter,
        hT = wT.onDragLeave,
        mT = wT.onDragOver,
        WT = wT.onDrop,
        BT = wT.onDropAccepted,
        FT = wT.onDropRejected,
        RT = wT.onFileDialogCancel,
        ST = wT.onFileDialogOpen,
        AT = wT.useFsAccessApi,
        DT = wT.autoFocus,
        MT = wT.preventDropOnDocument,
        uT = wT.noClick,
        fT = wT.noKeyboard,
        kT = wT.noDrag,
        XT = wT.noDragEventsBubbling,
        UT = wT.onError,
        bT = wT.validator,
        ET = (0, dT.useMemo)((function() {
          return function(TT) {
            if (vT(TT)) return Object.entries(TT).reduce((function(TT, wT) {
              var NT = LT(wT, 2),
                dT = NT[0],
                yT = NT[1];
              return [].concat(lT(TT), [dT], lT(yT))
            }), []).filter((function(TT) {
              return IT(TT) || tT(TT)
            })).join(",")
          }(NT)
        }), [NT]),
        iT = (0, dT.useMemo)((function() {
          return function(TT) {
            return vT(TT) ? [{
              description: "Files",
              accept: Object.entries(TT).filter((function(TT) {
                var wT = LT(TT, 2),
                  NT = wT[0],
                  dT = wT[1],
                  yT = !0;
                return IT(NT) || (console.warn('Skipped "'.concat(NT, '" because it is not a valid MIME type. Check https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types/Common_types for a list of valid MIME types.')), yT = !1), Array.isArray(dT) && dT.every(tT) || (console.warn('Skipped "'.concat(NT, '" because an invalid file extension was provided.')), yT = !1), yT
              })).reduce((function(TT, wT) {
                var NT = LT(wT, 2),
                  dT = NT[0],
                  yT = NT[1];
                return gT(gT({}, TT), {}, eT({}, dT, yT))
              }), {})
            }] : TT
          }(NT)
        }), [NT]),
        cT = (0, dT.useMemo)((function() {
          return "function" === typeof ST ? ST : Fw
        }), [ST]),
        KT = (0, dT.useMemo)((function() {
          return "function" === typeof RT ? RT : Fw
        }), [RT]),
        jT = (0, dT.useRef)(null),
        PT = (0, dT.useRef)(null),
        qT = dw((0, dT.useReducer)(Bw, mw), 2),
        zT = qT[0],
        sT = qT[1],
        QT = zT.pE,
        HT = zT.isFileDialogActive,
        yw = (0, dT.useRef)("undefined" !== typeof window && window.isSecureContext && AT && "showOpenFilePicker" in window),
        rw = function() {
          !yw.current && HT && setTimeout((function() {
            PT.current && (PT.current.files.length || (sT({
              type: "closeDialog"
            }), KT()))
          }), 300)
        };
      (0, dT.useEffect)((function() {
        return window.addEventListener("focus", rw, !1),
          function() {
            window.removeEventListener("focus", rw, !1)
          }
      }), [PT, HT, KT, yw]);
      var xw = (0, dT.useRef)([]),
        Vw = function(TT) {
          jT.current && jT.current.contains(TT.target) || (TT.preventDefault(), xw.current = [])
        };
      (0, dT.useEffect)((function() {
        return MT && (document.addEventListener("dragover", CT, !1), document.addEventListener("drop", Vw, !1)),
          function() {
            MT && (document.removeEventListener("dragover", CT), document.removeEventListener("drop", Vw))
          }
      }), [jT, MT]), (0, dT.useEffect)((function() {
        return !yT && DT && jT.current && jT.current.focus(),
          function() {}
      }), [jT, DT, yT]);
      var Ww = (0, dT.useCallback)((function(TT) {
          UT ? UT(TT) : console.error(TT)
        }), [UT]),
        Rw = (0, dT.useCallback)((function(TT) {
          TT.preventDefault(), TT.persist(), ew(TT), xw.current = [].concat(Nw(xw.current), [TT.target]), OT(TT) && Promise.resolve(rT(TT)).then((function(wT) {
            if (!JT(TT) || XT) {
              var NT = wT.length,
                dT = NT > 0 && function(TT) {
                  var wT = TT.files,
                    NT = TT.accept,
                    dT = TT.minSize,
                    yT = TT.maxSize,
                    rT = TT.multiple,
                    xT = TT.maxFiles,
                    YT = TT.validator;
                  return !(!rT && wT.length > 1 || rT && xT >= 1 && wT.length > xT) && wT.every((function(TT) {
                    var wT = LT(pT(TT, NT), 1)[0],
                      rT = LT(nT(TT, dT, yT), 1)[0],
                      xT = YT ? YT(TT) : null;
                    return wT && rT && !xT
                  }))
                }({
                  files: wT,
                  accept: ET,
                  minSize: YT,
                  maxSize: xT,
                  multiple: GT,
                  maxFiles: oT,
                  validator: bT
                });
              sT({
                isDragAccept: dT,
                isDragReject: NT > 0 && !dT,
                isDragActive: !0,
                type: "setDraggedFiles"
              }), VT && VT(TT)
            }
          })).catch((function(TT) {
            return Ww(TT)
          }))
        }), [rT, VT, Ww, XT, ET, YT, xT, GT, oT, bT]),
        Sw = (0, dT.useCallback)((function(TT) {
          TT.preventDefault(), TT.persist(), ew(TT);
          var wT = OT(TT);
          if (wT && TT.dataTransfer) try {
            TT.dataTransfer.dropEffect = "copy"
          } catch (NT) {}
          return wT && mT && mT(TT), !1
        }), [mT, XT]),
        Aw = (0, dT.useCallback)((function(TT) {
          TT.preventDefault(), TT.persist(), ew(TT);
          var wT = xw.current.filter((function(TT) {
              return jT.current && jT.current.contains(TT)
            })),
            NT = wT.indexOf(TT.target); - 1 !== NT && wT.splice(NT, 1), xw.current = wT, wT.length > 0 || (sT({
            type: "setDraggedFiles",
            isDragActive: !1,
            isDragAccept: !1,
            isDragReject: !1
          }), OT(TT) && hT && hT(TT))
        }), [jT, hT, XT]),
        Dw = (0, dT.useCallback)((function(TT, wT) {
          var NT = [],
            dT = [];
          TT.forEach((function(TT) {
            var wT = dw(pT(TT, ET), 2),
              yT = wT[0],
              rT = wT[1],
              GT = dw(nT(TT, YT, xT), 2),
              oT = GT[0],
              VT = GT[1],
              hT = bT ? bT(TT) : null;
            if (yT && oT && !hT) NT.push(TT);
            else {
              var mT = [rT, VT];
              hT && (mT = mT.concat(hT)), dT.push({
                file: TT,
                errors: mT.filter((function(TT) {
                  return TT
                }))
              })
            }
          })), (!GT && NT.length > 1 || GT && oT >= 1 && NT.length > oT) && (NT.forEach((function(TT) {
            dT.push({
              file: TT,
              errors: [aT]
            })
          })), NT.splice(0)), sT({
            acceptedFiles: NT,
            fileRejections: dT,
            type: "setFiles"
          }), WT && WT(NT, dT, wT), dT.length > 0 && FT && FT(dT, wT), NT.length > 0 && BT && BT(NT, wT)
        }), [sT, GT, ET, YT, xT, oT, WT, BT, FT, bT]),
        Mw = (0, dT.useCallback)((function(TT) {
          TT.preventDefault(), TT.persist(), ew(TT), xw.current = [], OT(TT) && Promise.resolve(rT(TT)).then((function(wT) {
            JT(TT) && !XT || Dw(wT, TT)
          })).catch((function(TT) {
            return Ww(TT)
          })), sT({
            type: "reset"
          })
        }), [rT, Dw, Ww, XT]),
        uw = (0, dT.useCallback)((function() {
          if (yw.current) {
            sT({
              type: "openDialog"
            }), cT();
            var TT = {
              multiple: GT,
              types: iT
            };
            window.showOpenFilePicker(TT).then((function(TT) {
              return rT(TT)
            })).then((function(TT) {
              Dw(TT, null), sT({
                type: "closeDialog"
              })
            })).catch((function(TT) {
              var wT;
              (wT = TT) instanceof DOMException && ("AbortError" === wT.name || wT.code === wT.ABORT_ERR) ? (KT(TT), sT({
                type: "closeDialog"
              })) : ! function(TT) {
                return TT instanceof DOMException && ("SecurityError" === TT.name || TT.code === TT.SECURITY_ERR)
              }(TT) ? Ww(TT) : (yw.current = !1, PT.current ? (PT.current.value = null, PT.current.click()) : Ww(new Error("Cannot open the file picker because the https://developer.mozilla.org/en-US/docs/Web/API/File_System_Access_API is not supported and no <input> was provided.")))
            }))
          } else PT.current && (sT({
            type: "openDialog"
          }), cT(), PT.current.value = null, PT.current.click())
        }), [sT, cT, KT, AT, Dw, Ww, iT, GT]),
        fw = (0, dT.useCallback)((function(TT) {
          jT.current && jT.current.isEqualNode(TT.target) && (" " !== TT.key && "Enter" !== TT.key && 32 !== TT.keyCode && 13 !== TT.keyCode || (TT.preventDefault(), uw()))
        }), [jT, uw]),
        kw = (0, dT.useCallback)((function() {
          sT({
            type: "focus"
          })
        }), []),
        Xw = (0, dT.useCallback)((function() {
          sT({
            type: "blur"
          })
        }), []),
        Uw = (0, dT.useCallback)((function() {
          uT || (! function() {
            var TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window.navigator.userAgent;
            return function(TT) {
              return -1 !== TT.indexOf("MSIE") || -1 !== TT.indexOf("Trident/")
            }(TT) || function(TT) {
              return -1 !== TT.indexOf("Edge/")
            }(TT)
          }() ? uw() : setTimeout(uw, 0))
        }), [uT, uw]),
        lw = function(TT) {
          return yT ? null : TT
        },
        bw = function(TT) {
          return fT ? null : lw(TT)
        },
        gw = function(TT) {
          return kT ? null : lw(TT)
        },
        ew = function(TT) {
          XT && TT.stopPropagation()
        },
        Lw = (0, dT.useMemo)((function() {
          return function() {
            var TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
              wT = TT.refKey,
              NT = void 0 === wT ? "ref" : wT,
              dT = TT.role,
              rT = TT.onKeyDown,
              xT = TT.onFocus,
              YT = TT.onBlur,
              GT = TT.onClick,
              oT = TT.onDragEnter,
              VT = TT.onDragOver,
              hT = TT.onDragLeave,
              mT = TT.onDrop,
              WT = ow(TT, Tw);
            return Yw(Yw(Gw({
              onKeyDown: bw(ZT(rT, fw)),
              onFocus: bw(ZT(xT, kw)),
              onBlur: bw(ZT(YT, Xw)),
              onClick: lw(ZT(GT, Uw)),
              onDragEnter: gw(ZT(oT, Rw)),
              onDragOver: gw(ZT(VT, Sw)),
              onDragLeave: gw(ZT(hT, Aw)),
              onDrop: gw(ZT(mT, Mw)),
              role: "string" === typeof dT && "" !== dT ? dT : "presentation"
            }, NT, jT), yT || fT ? {} : {
              tabIndex: 0
            }), WT)
          }
        }), [jT, fw, kw, Xw, Uw, Rw, Sw, Aw, Mw, fT, kT, yT]),
        Ew = (0, dT.useCallback)((function(TT) {
          TT.stopPropagation()
        }), []),
        iw = (0, dT.useMemo)((function() {
          return function() {
            var TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
              wT = TT.refKey,
              NT = void 0 === wT ? "ref" : wT,
              dT = TT.onChange,
              yT = TT.onClick,
              rT = ow(TT, ww);
            return Yw(Yw({}, Gw({
              accept: ET,
              multiple: GT,
              type: "file",
              style: {
                display: "none"
              },
              onChange: lw(ZT(dT, Mw)),
              onClick: lw(ZT(yT, Ew)),
              tabIndex: -1
            }, NT, PT)), rT)
          }
        }), [PT, NT, GT, Mw, yT]);
      return Yw(Yw({}, zT), {}, {
        pE: QT && !yT,
        getRootProps: Lw,
        getInputProps: iw,
        rootRef: jT,
        inputRef: PT,
        open: lw(uw)
      })
    }

    function Bw(TT, wT) {
      switch (wT.type) {
        case "focus":
          return Yw(Yw({}, TT), {}, {
            pE: !0
          });
        case "blur":
          return Yw(Yw({}, TT), {}, {
            pE: !1
          });
        case "openDialog":
          return Yw(Yw({}, mw), {}, {
            isFileDialogActive: !0
          });
        case "closeDialog":
          return Yw(Yw({}, TT), {}, {
            isFileDialogActive: !1
          });
        case "setDraggedFiles":
          return Yw(Yw({}, TT), {}, {
            isDragActive: wT.isDragActive,
            isDragAccept: wT.isDragAccept,
            isDragReject: wT.isDragReject
          });
        case "setFiles":
          return Yw(Yw({}, TT), {}, {
            acceptedFiles: wT.acceptedFiles,
            fileRejections: wT.fileRejections
          });
        case "reset":
          return Yw({}, mw);
        default:
          return TT
      }
    }

    function Fw() {}
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);