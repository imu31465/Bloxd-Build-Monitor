export const id = 126;
export const ids = [126];
export const modules = {
  6256: (FF, jF) => {
    jF.e = function(FF, jF) {
      if (FF && jF) {
        var pF = Array.isArray(jF) ? jF : jF.split(","),
          HF = FF.name || "",
          oF = (FF.type || "").toLowerCase(),
          vF = oF.replace(/\/.*$/, "");
        return pF.some((function(FF) {
          var jF = FF.trim().toLowerCase();
          return "." === jF.charAt(0) ? HF.toLowerCase().endsWith(jF) : jF.endsWith("/*") ? vF === jF.replace(/\/.*$/, "") : oF === jF
        }))
      }
      return !0
    }
  },
  6240: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => ij
    });
    var HF = pF(51),
      oF = pF(6242),
      vF = pF.n(oF);

    function WF(FF, jF, pF, HF) {
      return new(pF || (pF = Promise))((function(oF, vF) {
        function WF(FF) {
          try {
            KF(HF.next(FF))
          } catch (jF) {
            vF(jF)
          }
        }

        function tF(FF) {
          try {
            KF(HF.throw(FF))
          } catch (jF) {
            vF(jF)
          }
        }

        function KF(FF) {
          var jF;
          FF.done ? oF(FF.value) : (jF = FF.value, jF instanceof pF ? jF : new pF((function(FF) {
            FF(jF)
          }))).then(WF, tF)
        }
        KF((HF = HF.apply(FF, jF || [])).next())
      }))
    }

    function tF(FF, jF) {
      var pF, HF, oF, vF, WF = {
        label: 0,
        sent: function() {
          if (1 & oF[0]) throw oF[1];
          return oF[1]
        },
        trys: [],
        ops: []
      };
      return vF = {
        next: tF(0),
        throw: tF(1),
        return: tF(2)
      }, "function" === typeof Symbol && (vF[Symbol.iterator] = function() {
        return this
      }), vF;

      function tF(tF) {
        return function(KF) {
          return function(tF) {
            if (pF) throw new TypeError("Generator is already executing.");
            for (; vF && (vF = 0, tF[0] && (WF = 0)), WF;) try {
              if (pF = 1, HF && (oF = 2 & tF[0] ? HF.return : tF[0] ? HF.throw || ((oF = HF.return) && oF.call(HF), 0) : HF.next) && !(oF = oF.call(HF, tF[1])).done) return oF;
              switch (HF = 0, oF && (tF = [2 & tF[0], oF.value]), tF[0]) {
                case 0:
                case 1:
                  oF = tF;
                  break;
                case 4:
                  return WF.label++, {
                    value: tF[1],
                    done: !1
                  };
                case 5:
                  WF.label++, HF = tF[1], tF = [0];
                  continue;
                case 7:
                  tF = WF.ops.pop(), WF.trys.pop();
                  continue;
                default:
                  if (!(oF = (oF = WF.trys).length > 0 && oF[oF.length - 1]) && (6 === tF[0] || 2 === tF[0])) {
                    WF = 0;
                    continue
                  }
                  if (3 === tF[0] && (!oF || tF[1] > oF[0] && tF[1] < oF[3])) {
                    WF.label = tF[1];
                    break
                  }
                  if (6 === tF[0] && WF.label < oF[1]) {
                    WF.label = oF[1], oF = tF;
                    break
                  }
                  if (oF && WF.label < oF[2]) {
                    WF.label = oF[2], WF.ops.push(tF);
                    break
                  }
                  oF[2] && WF.ops.pop(), WF.trys.pop();
                  continue
              }
              tF = jF.call(FF, WF)
            } catch (KF) {
              tF = [6, KF], HF = 0
            } finally {
              pF = oF = 0
            }
            if (5 & tF[0]) throw tF[1];
            return {
              value: tF[0] ? tF[1] : void 0,
              done: !0
            }
          }([tF, KF])
        }
      }
    }
    Object.create;

    function KF(FF, jF) {
      var pF = "function" === typeof Symbol && FF[Symbol.iterator];
      if (!pF) return FF;
      var HF, oF, vF = pF.call(FF),
        WF = [];
      try {
        for (;
          (void 0 === jF || jF-- > 0) && !(HF = vF.next()).done;) WF.push(HF.value)
      } catch (tF) {
        oF = {
          error: tF
        }
      } finally {
        try {
          HF && !HF.done && (pF = vF.return) && pF.call(vF)
        } finally {
          if (oF) throw oF.error
        }
      }
      return WF
    }

    function zF(FF, jF, pF) {
      if (pF || 2 === arguments.length)
        for (var HF, oF = 0, vF = jF.length; oF < vF; oF++) !HF && oF in jF || (HF || (HF = Array.prototype.slice.call(jF, 0, oF)), HF[oF] = jF[oF]);
      return FF.concat(HF || Array.prototype.slice.call(jF))
    }
    Object.create;
    "function" === typeof SuppressedError && SuppressedError;
    var CF = new Map([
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
      ["fW", "application/vnd.ms-outlook"]
    ]);

    function qF(FF, jF) {
      var pF = function(FF) {
        var jF = FF.name;
        if (jF && -1 !== jF.lastIndexOf(".") && !FF.type) {
          var pF = jF.split(".").pop().toLowerCase(),
            HF = CF.get(pF);
          HF && Object.defineProperty(FF, "type", {
            value: HF,
            writable: !1,
            configurable: !1,
            enumerable: !0
          })
        }
        return FF
      }(FF);
      if ("string" !== typeof pF.path) {
        var HF = FF.webkitRelativePath;
        Object.defineProperty(pF, "path", {
          value: "string" === typeof jF ? jF : "string" === typeof HF && HF.length > 0 ? HF : FF.name,
          writable: !1,
          configurable: !1,
          enumerable: !0
        })
      }
      return pF
    }
    var gF = [".DS_Store", "Thumbs.db"];

    function iF(FF) {
      return "object" === typeof FF && null !== FF
    }

    function lF(FF) {
      return JF(FF.target.files).map((function(FF) {
        return qF(FF)
      }))
    }

    function sF(FF) {
      return WF(this, void 0, void 0, (function() {
        return tF(this, (function(jF) {
          switch (jF.label) {
            case 0:
              return [4, Promise.all(FF.map((function(FF) {
                return FF.getFile()
              })))];
            case 1:
              return [2, jF.sent().map((function(FF) {
                return qF(FF)
              }))]
          }
        }))
      }))
    }

    function ZF(FF, jF) {
      return WF(this, void 0, void 0, (function() {
        var pF;
        return tF(this, (function(HF) {
          switch (HF.label) {
            case 0:
              return FF.items ? (pF = JF(FF.items).filter((function(FF) {
                return "file" === FF.kind
              })), "drop" !== jF ? [2, pF] : [4, Promise.all(pF.map(RF))]) : [3, 2];
            case 1:
              return [2, yF(DF(HF.sent()))];
            case 2:
              return [2, yF(JF(FF.files).map((function(FF) {
                return qF(FF)
              })))]
          }
        }))
      }))
    }

    function yF(FF) {
      return FF.filter((function(FF) {
        return -1 === gF.indexOf(FF.name)
      }))
    }

    function JF(FF) {
      if (null === FF) return [];
      for (var jF = [], pF = 0; pF < FF.length; pF++) {
        var HF = FF[pF];
        jF.push(HF)
      }
      return jF
    }

    function RF(FF) {
      if ("function" !== typeof FF.webkitGetAsEntry) return hF(FF);
      var jF = FF.webkitGetAsEntry();
      return jF && jF.isDirectory ? OF(jF) : hF(FF)
    }

    function DF(FF) {
      return FF.reduce((function(FF, jF) {
        return zF(zF([], KF(FF), !1), KF(Array.isArray(jF) ? DF(jF) : [jF]), !1)
      }), [])
    }

    function hF(FF) {
      var jF = FF.getAsFile();
      if (!jF) return Promise.reject("".concat(FF, " is not a File"));
      var pF = qF(jF);
      return Promise.resolve(pF)
    }

    function bF(FF) {
      return WF(this, void 0, void 0, (function() {
        return tF(this, (function(jF) {
          return [2, FF.isDirectory ? OF(FF) : YF(FF)]
        }))
      }))
    }

    function OF(FF) {
      var jF = FF.createReader();
      return new Promise((function(FF, pF) {
        var HF = [];
        ! function oF() {
          var vF = this;
          jF.readEntries((function(jF) {
            return WF(vF, void 0, void 0, (function() {
              var vF, WF, KF;
              return tF(this, (function(tF) {
                switch (tF.label) {
                  case 0:
                    if (jF.length) return [3, 5];
                    tF.label = 1;
                  case 1:
                    return tF.trys.push([1, 3, , 4]), [4, Promise.all(HF)];
                  case 2:
                    return vF = tF.sent(), FF(vF), [3, 4];
                  case 3:
                    return WF = tF.sent(), pF(WF), [3, 4];
                  case 4:
                    return [3, 6];
                  case 5:
                    KF = Promise.all(jF.map(bF)), HF.push(KF), oF(), tF.label = 6;
                  case 6:
                    return [2]
                }
              }))
            }))
          }), (function(FF) {
            pF(FF)
          }))
        }()
      }))
    }

    function YF(FF) {
      return WF(this, void 0, void 0, (function() {
        return tF(this, (function(jF) {
          return [2, new Promise((function(jF, pF) {
            FF.file((function(pF) {
              var HF = qF(pF, FF.fullPath);
              jF(HF)
            }), (function(FF) {
              pF(FF)
            }))
          }))]
        }))
      }))
    }
    var XF = pF(6256);

    function QF(FF) {
      return function(FF) {
        if (Array.isArray(FF)) return xF(FF)
      }(FF) || function(FF) {
        if ("undefined" !== typeof Symbol && null != FF[Symbol.iterator] || null != FF["@@iterator"]) return Array.from(FF)
      }(FF) || LF(FF) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function mF(FF, jF) {
      var pF = Object.keys(FF);
      if (Object.getOwnPropertySymbols) {
        var HF = Object.getOwnPropertySymbols(FF);
        jF && (HF = HF.filter((function(jF) {
          return Object.getOwnPropertyDescriptor(FF, jF).enumerable
        }))), pF.push.apply(pF, HF)
      }
      return pF
    }

    function IF(FF) {
      for (var jF = 1; jF < arguments.length; jF++) {
        var pF = null != arguments[jF] ? arguments[jF] : {};
        jF % 2 ? mF(Object(pF), !0).forEach((function(jF) {
          MF(FF, jF, pF[jF])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(FF, Object.getOwnPropertyDescriptors(pF)) : mF(Object(pF)).forEach((function(jF) {
          Object.defineProperty(FF, jF, Object.getOwnPropertyDescriptor(pF, jF))
        }))
      }
      return FF
    }

    function MF(FF, jF, pF) {
      return jF in FF ? Object.defineProperty(FF, jF, {
        value: pF,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : FF[jF] = pF, FF
    }

    function TF(FF, jF) {
      return function(FF) {
        if (Array.isArray(FF)) return FF
      }(FF) || function(FF, jF) {
        var pF = null == FF ? null : "undefined" !== typeof Symbol && FF[Symbol.iterator] || FF["@@iterator"];
        if (null == pF) return;
        var HF, oF, vF = [],
          WF = !0,
          tF = !1;
        try {
          for (pF = pF.call(FF); !(WF = (HF = pF.next()).done) && (vF.push(HF.value), !jF || vF.length !== jF); WF = !0);
        } catch (KF) {
          tF = !0, oF = KF
        } finally {
          try {
            WF || null == pF.return || pF.return()
          } finally {
            if (tF) throw oF
          }
        }
        return vF
      }(FF, jF) || LF(FF, jF) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function LF(FF, jF) {
      if (FF) {
        if ("string" === typeof FF) return xF(FF, jF);
        var pF = Object.prototype.toString.call(FF).slice(8, -1);
        return "Object" === pF && FF.constructor && (pF = FF.constructor.name), "Map" === pF || "Set" === pF ? Array.from(FF) : "Arguments" === pF || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(pF) ? xF(FF, jF) : void 0
      }
    }

    function xF(FF, jF) {
      (null == jF || jF > FF.length) && (jF = FF.length);
      for (var pF = 0, HF = new Array(jF); pF < jF; pF++) HF[pF] = FF[pF];
      return HF
    }
    var fF = "file-invalid-type",
      aF = "file-too-large",
      VF = "file-too-small",
      EF = "too-many-files",
      dF = function(FF) {
        FF = Array.isArray(FF) && 1 === FF.length ? FF[0] : FF;
        var jF = Array.isArray(FF) ? "one of ".concat(FF.join(", ")) : FF;
        return {
          code: fF,
          message: "File type must be ".concat(jF)
        }
      },
      nF = function(FF) {
        return {
          code: aF,
          message: "File is larger than ".concat(FF, " ").concat(1 === FF ? "byte" : "bytes")
        }
      },
      BF = function(FF) {
        return {
          code: VF,
          message: "File is smaller than ".concat(FF, " ").concat(1 === FF ? "byte" : "bytes")
        }
      },
      AF = {
        code: EF,
        message: "Too many files"
      };

    function UF(FF, jF) {
      var pF = "application/x-moz-file" === FF.type || (0, XF.e)(FF, jF);
      return [pF, pF ? null : dF(jF)]
    }

    function eF(FF, jF, pF) {
      if (GF(FF.size))
        if (GF(jF) && GF(pF)) {
          if (FF.size > pF) return [!1, nF(pF)];
          if (FF.size < jF) return [!1, BF(jF)]
        } else {
          if (GF(jF) && FF.size < jF) return [!1, BF(jF)];
          if (GF(pF) && FF.size > pF) return [!1, nF(pF)]
        } return [!0, null]
    }

    function GF(FF) {
      return void 0 !== FF && null !== FF
    }

    function SF(FF) {
      return "function" === typeof FF.isPropagationStopped ? FF.isPropagationStopped() : "undefined" !== typeof FF.cancelBubble && FF.cancelBubble
    }

    function wF(FF) {
      return FF.dataTransfer ? Array.prototype.some.call(FF.dataTransfer.types, (function(FF) {
        return "Files" === FF || "application/x-moz-file" === FF
      })) : !!FF.target && !!FF.target.files
    }

    function cF(FF) {
      FF.preventDefault()
    }

    function uF() {
      for (var FF = arguments.length, jF = new Array(FF), pF = 0; pF < FF; pF++) jF[pF] = arguments[pF];
      return function(FF) {
        for (var pF = arguments.length, HF = new Array(pF > 1 ? pF - 1 : 0), oF = 1; oF < pF; oF++) HF[oF - 1] = arguments[oF];
        return jF.some((function(jF) {
          return !SF(FF) && jF && jF.apply(void 0, [FF].concat(HF)), SF(FF)
        }))
      }
    }

    function rF(FF) {
      return "audio/*" === FF || "video/*" === FF || "image/*" === FF || "text/*" === FF || /\w+\/[-+.\w]+/g.test(FF)
    }

    function kF(FF) {
      return /^.*\.[\w]+$/.test(FF)
    }
    var PF = ["children"],
      NF = ["open"],
      Fj = ["refKey", "role", "onKeyDown", "onFocus", "onBlur", "onClick", "onDragEnter", "onDragOver", "onDragLeave", "onDrop"],
      jj = ["refKey", "onChange", "onClick"];

    function pj(FF) {
      return function(FF) {
        if (Array.isArray(FF)) return vj(FF)
      }(FF) || function(FF) {
        if ("undefined" !== typeof Symbol && null != FF[Symbol.iterator] || null != FF["@@iterator"]) return Array.from(FF)
      }(FF) || oj(FF) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Hj(FF, jF) {
      return function(FF) {
        if (Array.isArray(FF)) return FF
      }(FF) || function(FF, jF) {
        var pF = null == FF ? null : "undefined" !== typeof Symbol && FF[Symbol.iterator] || FF["@@iterator"];
        if (null == pF) return;
        var HF, oF, vF = [],
          WF = !0,
          tF = !1;
        try {
          for (pF = pF.call(FF); !(WF = (HF = pF.next()).done) && (vF.push(HF.value), !jF || vF.length !== jF); WF = !0);
        } catch (KF) {
          tF = !0, oF = KF
        } finally {
          try {
            WF || null == pF.return || pF.return()
          } finally {
            if (tF) throw oF
          }
        }
        return vF
      }(FF, jF) || oj(FF, jF) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function oj(FF, jF) {
      if (FF) {
        if ("string" === typeof FF) return vj(FF, jF);
        var pF = Object.prototype.toString.call(FF).slice(8, -1);
        return "Object" === pF && FF.constructor && (pF = FF.constructor.name), "Map" === pF || "Set" === pF ? Array.from(FF) : "Arguments" === pF || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(pF) ? vj(FF, jF) : void 0
      }
    }

    function vj(FF, jF) {
      (null == jF || jF > FF.length) && (jF = FF.length);
      for (var pF = 0, HF = new Array(jF); pF < jF; pF++) HF[pF] = FF[pF];
      return HF
    }

    function Wj(FF, jF) {
      var pF = Object.keys(FF);
      if (Object.getOwnPropertySymbols) {
        var HF = Object.getOwnPropertySymbols(FF);
        jF && (HF = HF.filter((function(jF) {
          return Object.getOwnPropertyDescriptor(FF, jF).enumerable
        }))), pF.push.apply(pF, HF)
      }
      return pF
    }

    function tj(FF) {
      for (var jF = 1; jF < arguments.length; jF++) {
        var pF = null != arguments[jF] ? arguments[jF] : {};
        jF % 2 ? Wj(Object(pF), !0).forEach((function(jF) {
          Kj(FF, jF, pF[jF])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(FF, Object.getOwnPropertyDescriptors(pF)) : Wj(Object(pF)).forEach((function(jF) {
          Object.defineProperty(FF, jF, Object.getOwnPropertyDescriptor(pF, jF))
        }))
      }
      return FF
    }

    function Kj(FF, jF, pF) {
      return jF in FF ? Object.defineProperty(FF, jF, {
        value: pF,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : FF[jF] = pF, FF
    }

    function zj(FF, jF) {
      if (null == FF) return {};
      var pF, HF, oF = function(FF, jF) {
        if (null == FF) return {};
        var pF, HF, oF = {},
          vF = Object.keys(FF);
        for (HF = 0; HF < vF.length; HF++) pF = vF[HF], jF.indexOf(pF) >= 0 || (oF[pF] = FF[pF]);
        return oF
      }(FF, jF);
      if (Object.getOwnPropertySymbols) {
        var vF = Object.getOwnPropertySymbols(FF);
        for (HF = 0; HF < vF.length; HF++) pF = vF[HF], jF.indexOf(pF) >= 0 || Object.prototype.propertyIsEnumerable.call(FF, pF) && (oF[pF] = FF[pF])
      }
      return oF
    }
    var Cj = (0, HF.forwardRef)((function(FF, jF) {
      var pF = FF.children,
        oF = ij(zj(FF, PF)),
        vF = oF.open,
        WF = zj(oF, NF);
      return (0, HF.useImperativeHandle)(jF, (function() {
        return {
          open: vF
        }
      }), [vF]), HF.createElement(HF.Fragment, null, pF(tj(tj({}, WF), {}, {
        open: vF
      })))
    }));
    Cj.displayName = "Dropzone";
    var qj = {
      disabled: !1,
      getFilesFromEvent: function(FF) {
        return WF(this, void 0, void 0, (function() {
          return tF(this, (function(jF) {
            return iF(FF) && iF(FF.dataTransfer) ? [2, ZF(FF.dataTransfer, FF.type)] : function(FF) {
              return iF(FF) && iF(FF.target)
            }(FF) ? [2, lF(FF)] : Array.isArray(FF) && FF.every((function(FF) {
              return "getFile" in FF && "function" === typeof FF.getFile
            })) ? [2, sF(FF)] : [2, []]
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
    Cj.defaultProps = qj, Cj.propTypes = {
      children: vF().func,
      accept: vF().objectOf(vF().arrayOf(vF().string)),
      multiple: vF().bool,
      preventDropOnDocument: vF().bool,
      noClick: vF().bool,
      noKeyboard: vF().bool,
      noDrag: vF().bool,
      noDragEventsBubbling: vF().bool,
      minSize: vF().number,
      maxSize: vF().number,
      maxFiles: vF().number,
      disabled: vF().bool,
      getFilesFromEvent: vF().func,
      onFileDialogCancel: vF().func,
      onFileDialogOpen: vF().func,
      useFsAccessApi: vF().bool,
      autoFocus: vF().bool,
      onDragEnter: vF().func,
      onDragLeave: vF().func,
      onDragOver: vF().func,
      onDrop: vF().func,
      onDropAccepted: vF().func,
      onDropRejected: vF().func,
      onError: vF().func,
      validator: vF().func
    };
    var gj = {
      zV: !1,
      isFileDialogActive: !1,
      isDragActive: !1,
      isDragAccept: !1,
      isDragReject: !1,
      acceptedFiles: [],
      fileRejections: []
    };

    function ij() {
      var FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        jF = tj(tj({}, qj), FF),
        pF = jF.accept,
        oF = jF.disabled,
        vF = jF.getFilesFromEvent,
        WF = jF.maxSize,
        tF = jF.minSize,
        KF = jF.multiple,
        zF = jF.maxFiles,
        CF = jF.onDragEnter,
        qF = jF.onDragLeave,
        gF = jF.onDragOver,
        iF = jF.onDrop,
        lF = jF.onDropAccepted,
        sF = jF.onDropRejected,
        ZF = jF.onFileDialogCancel,
        yF = jF.onFileDialogOpen,
        JF = jF.useFsAccessApi,
        RF = jF.autoFocus,
        DF = jF.preventDropOnDocument,
        hF = jF.noClick,
        bF = jF.noKeyboard,
        OF = jF.noDrag,
        YF = jF.noDragEventsBubbling,
        XF = jF.onError,
        mF = jF.validator,
        LF = (0, HF.useMemo)((function() {
          return function(FF) {
            if (GF(FF)) return Object.entries(FF).reduce((function(FF, jF) {
              var pF = TF(jF, 2),
                HF = pF[0],
                oF = pF[1];
              return [].concat(QF(FF), [HF], QF(oF))
            }), []).filter((function(FF) {
              return rF(FF) || kF(FF)
            })).join(",")
          }(pF)
        }), [pF]),
        xF = (0, HF.useMemo)((function() {
          return function(FF) {
            return GF(FF) ? [{
              description: "Files",
              accept: Object.entries(FF).filter((function(FF) {
                var jF = TF(FF, 2),
                  pF = jF[0],
                  HF = jF[1],
                  oF = !0;
                return rF(pF) || (console.warn('Skipped "'.concat(pF, '" because it is not a valid MIME type. Check https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types/Common_types for a list of valid MIME types.')), oF = !1), Array.isArray(HF) && HF.every(kF) || (console.warn('Skipped "'.concat(pF, '" because an invalid file extension was provided.')), oF = !1), oF
              })).reduce((function(FF, jF) {
                var pF = TF(jF, 2),
                  HF = pF[0],
                  oF = pF[1];
                return IF(IF({}, FF), {}, MF({}, HF, oF))
              }), {})
            }] : FF
          }(pF)
        }), [pF]),
        fF = (0, HF.useMemo)((function() {
          return "function" === typeof yF ? yF : sj
        }), [yF]),
        aF = (0, HF.useMemo)((function() {
          return "function" === typeof ZF ? ZF : sj
        }), [ZF]),
        VF = (0, HF.useRef)(null),
        EF = (0, HF.useRef)(null),
        dF = Hj((0, HF.useReducer)(lj, gj), 2),
        nF = dF[0],
        BF = dF[1],
        PF = nF.zV,
        NF = nF.isFileDialogActive,
        oj = (0, HF.useRef)("undefined" !== typeof window && window.isSecureContext && JF && "showOpenFilePicker" in window),
        vj = function() {
          !oj.current && NF && setTimeout((function() {
            EF.current && (EF.current.files.length || (BF({
              type: "closeDialog"
            }), aF()))
          }), 300)
        };
      (0, HF.useEffect)((function() {
        return window.addEventListener("focus", vj, !1),
          function() {
            window.removeEventListener("focus", vj, !1)
          }
      }), [EF, NF, aF, oj]);
      var Wj = (0, HF.useRef)([]),
        Cj = function(FF) {
          VF.current && VF.current.contains(FF.target) || (FF.preventDefault(), Wj.current = [])
        };
      (0, HF.useEffect)((function() {
        return DF && (document.addEventListener("dragover", cF, !1), document.addEventListener("drop", Cj, !1)),
          function() {
            DF && (document.removeEventListener("dragover", cF), document.removeEventListener("drop", Cj))
          }
      }), [VF, DF]), (0, HF.useEffect)((function() {
        return !oF && RF && VF.current && VF.current.focus(),
          function() {}
      }), [VF, RF, oF]);
      var ij = (0, HF.useCallback)((function(FF) {
          XF ? XF(FF) : console.error(FF)
        }), [XF]),
        Zj = (0, HF.useCallback)((function(FF) {
          FF.preventDefault(), FF.persist(), Mj(FF), Wj.current = [].concat(pj(Wj.current), [FF.target]), wF(FF) && Promise.resolve(vF(FF)).then((function(jF) {
            if (!SF(FF) || YF) {
              var pF = jF.length,
                HF = pF > 0 && function(FF) {
                  var jF = FF.files,
                    pF = FF.accept,
                    HF = FF.minSize,
                    oF = FF.maxSize,
                    vF = FF.multiple,
                    WF = FF.maxFiles,
                    tF = FF.validator;
                  return !(!vF && jF.length > 1 || vF && WF >= 1 && jF.length > WF) && jF.every((function(FF) {
                    var jF = TF(UF(FF, pF), 1)[0],
                      vF = TF(eF(FF, HF, oF), 1)[0],
                      WF = tF ? tF(FF) : null;
                    return jF && vF && !WF
                  }))
                }({
                  files: jF,
                  accept: LF,
                  minSize: tF,
                  maxSize: WF,
                  multiple: KF,
                  maxFiles: zF,
                  validator: mF
                });
              BF({
                isDragAccept: HF,
                isDragReject: pF > 0 && !HF,
                isDragActive: !0,
                type: "setDraggedFiles"
              }), CF && CF(FF)
            }
          })).catch((function(FF) {
            return ij(FF)
          }))
        }), [vF, CF, ij, YF, LF, tF, WF, KF, zF, mF]),
        yj = (0, HF.useCallback)((function(FF) {
          FF.preventDefault(), FF.persist(), Mj(FF);
          var jF = wF(FF);
          if (jF && FF.dataTransfer) try {
            FF.dataTransfer.dropEffect = "copy"
          } catch (pF) {}
          return jF && gF && gF(FF), !1
        }), [gF, YF]),
        Jj = (0, HF.useCallback)((function(FF) {
          FF.preventDefault(), FF.persist(), Mj(FF);
          var jF = Wj.current.filter((function(FF) {
              return VF.current && VF.current.contains(FF)
            })),
            pF = jF.indexOf(FF.target); - 1 !== pF && jF.splice(pF, 1), Wj.current = jF, jF.length > 0 || (BF({
            type: "setDraggedFiles",
            isDragActive: !1,
            isDragAccept: !1,
            isDragReject: !1
          }), wF(FF) && qF && qF(FF))
        }), [VF, qF, YF]),
        Rj = (0, HF.useCallback)((function(FF, jF) {
          var pF = [],
            HF = [];
          FF.forEach((function(FF) {
            var jF = Hj(UF(FF, LF), 2),
              oF = jF[0],
              vF = jF[1],
              KF = Hj(eF(FF, tF, WF), 2),
              zF = KF[0],
              CF = KF[1],
              qF = mF ? mF(FF) : null;
            if (oF && zF && !qF) pF.push(FF);
            else {
              var gF = [vF, CF];
              qF && (gF = gF.concat(qF)), HF.push({
                file: FF,
                errors: gF.filter((function(FF) {
                  return FF
                }))
              })
            }
          })), (!KF && pF.length > 1 || KF && zF >= 1 && pF.length > zF) && (pF.forEach((function(FF) {
            HF.push({
              file: FF,
              errors: [AF]
            })
          })), pF.splice(0)), BF({
            acceptedFiles: pF,
            fileRejections: HF,
            type: "setFiles"
          }), iF && iF(pF, HF, jF), HF.length > 0 && sF && sF(HF, jF), pF.length > 0 && lF && lF(pF, jF)
        }), [BF, KF, LF, tF, WF, zF, iF, lF, sF, mF]),
        Dj = (0, HF.useCallback)((function(FF) {
          FF.preventDefault(), FF.persist(), Mj(FF), Wj.current = [], wF(FF) && Promise.resolve(vF(FF)).then((function(jF) {
            SF(FF) && !YF || Rj(jF, FF)
          })).catch((function(FF) {
            return ij(FF)
          })), BF({
            type: "reset"
          })
        }), [vF, Rj, ij, YF]),
        hj = (0, HF.useCallback)((function() {
          if (oj.current) {
            BF({
              type: "openDialog"
            }), fF();
            var FF = {
              multiple: KF,
              types: xF
            };
            window.showOpenFilePicker(FF).then((function(FF) {
              return vF(FF)
            })).then((function(FF) {
              Rj(FF, null), BF({
                type: "closeDialog"
              })
            })).catch((function(FF) {
              var jF;
              (jF = FF) instanceof DOMException && ("AbortError" === jF.name || jF.code === jF.ABORT_ERR) ? (aF(FF), BF({
                type: "closeDialog"
              })) : ! function(FF) {
                return FF instanceof DOMException && ("SecurityError" === FF.name || FF.code === FF.SECURITY_ERR)
              }(FF) ? ij(FF) : (oj.current = !1, EF.current ? (EF.current.value = null, EF.current.click()) : ij(new Error("Cannot open the file picker because the https://developer.mozilla.org/en-US/docs/Web/API/File_System_Access_API is not supported and no <input> was provided.")))
            }))
          } else EF.current && (BF({
            type: "openDialog"
          }), fF(), EF.current.value = null, EF.current.click())
        }), [BF, fF, aF, JF, Rj, ij, xF, KF]),
        bj = (0, HF.useCallback)((function(FF) {
          VF.current && VF.current.isEqualNode(FF.target) && (" " !== FF.key && "Enter" !== FF.key && 32 !== FF.keyCode && 13 !== FF.keyCode || (FF.preventDefault(), hj()))
        }), [VF, hj]),
        Oj = (0, HF.useCallback)((function() {
          BF({
            type: "focus"
          })
        }), []),
        Yj = (0, HF.useCallback)((function() {
          BF({
            type: "blur"
          })
        }), []),
        Xj = (0, HF.useCallback)((function() {
          hF || (! function() {
            var FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window.navigator.userAgent;
            return function(FF) {
              return -1 !== FF.indexOf("MSIE") || -1 !== FF.indexOf("Trident/")
            }(FF) || function(FF) {
              return -1 !== FF.indexOf("Edge/")
            }(FF)
          }() ? hj() : setTimeout(hj, 0))
        }), [hF, hj]),
        Qj = function(FF) {
          return oF ? null : FF
        },
        mj = function(FF) {
          return bF ? null : Qj(FF)
        },
        Ij = function(FF) {
          return OF ? null : Qj(FF)
        },
        Mj = function(FF) {
          YF && FF.stopPropagation()
        },
        Tj = (0, HF.useMemo)((function() {
          return function() {
            var FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
              jF = FF.refKey,
              pF = void 0 === jF ? "ref" : jF,
              HF = FF.role,
              vF = FF.onKeyDown,
              WF = FF.onFocus,
              tF = FF.onBlur,
              KF = FF.onClick,
              zF = FF.onDragEnter,
              CF = FF.onDragOver,
              qF = FF.onDragLeave,
              gF = FF.onDrop,
              iF = zj(FF, Fj);
            return tj(tj(Kj({
              onKeyDown: mj(uF(vF, bj)),
              onFocus: mj(uF(WF, Oj)),
              onBlur: mj(uF(tF, Yj)),
              onClick: Qj(uF(KF, Xj)),
              onDragEnter: Ij(uF(zF, Zj)),
              onDragOver: Ij(uF(CF, yj)),
              onDragLeave: Ij(uF(qF, Jj)),
              onDrop: Ij(uF(gF, Dj)),
              role: "string" === typeof HF && "" !== HF ? HF : "presentation"
            }, pF, VF), oF || bF ? {} : {
              tabIndex: 0
            }), iF)
          }
        }), [VF, bj, Oj, Yj, Xj, Zj, yj, Jj, Dj, bF, OF, oF]),
        Lj = (0, HF.useCallback)((function(FF) {
          FF.stopPropagation()
        }), []),
        xj = (0, HF.useMemo)((function() {
          return function() {
            var FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
              jF = FF.refKey,
              pF = void 0 === jF ? "ref" : jF,
              HF = FF.onChange,
              oF = FF.onClick,
              vF = zj(FF, jj);
            return tj(tj({}, Kj({
              accept: LF,
              multiple: KF,
              type: "file",
              style: {
                display: "none"
              },
              onChange: Qj(uF(HF, Dj)),
              onClick: Qj(uF(oF, Lj)),
              tabIndex: -1
            }, pF, EF)), vF)
          }
        }), [EF, pF, KF, Dj, oF]);
      return tj(tj({}, nF), {}, {
        zV: PF && !oF,
        getRootProps: Tj,
        getInputProps: xj,
        rootRef: VF,
        inputRef: EF,
        open: Qj(hj)
      })
    }

    function lj(FF, jF) {
      switch (jF.type) {
        case "focus":
          return tj(tj({}, FF), {}, {
            zV: !0
          });
        case "blur":
          return tj(tj({}, FF), {}, {
            zV: !1
          });
        case "openDialog":
          return tj(tj({}, gj), {}, {
            isFileDialogActive: !0
          });
        case "closeDialog":
          return tj(tj({}, FF), {}, {
            isFileDialogActive: !1
          });
        case "setDraggedFiles":
          return tj(tj({}, FF), {}, {
            isDragActive: jF.isDragActive,
            isDragAccept: jF.isDragAccept,
            isDragReject: jF.isDragReject
          });
        case "setFiles":
          return tj(tj({}, FF), {}, {
            acceptedFiles: jF.acceptedFiles,
            fileRejections: jF.fileRejections
          });
        case "reset":
          return tj({}, gj);
        default:
          return FF
      }
    }

    function sj() {}
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);