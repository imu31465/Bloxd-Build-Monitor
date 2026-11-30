export const id = 123;
export const ids = [123];
export const modules = {
  6137: (CC, DC) => {
    DC.b = function(CC, DC) {
      if (CC && DC) {
        var lC = Array.isArray(DC) ? DC : DC.split(","),
          oC = CC.name || "",
          aC = (CC.type || "").toLowerCase(),
          PC = aC.replace(/\/.*$/, "");
        return lC.some((function(CC) {
          var DC = CC.trim().toLowerCase();
          return "." === DC.charAt(0) ? oC.toLowerCase().endsWith(DC) : DC.endsWith("/*") ? PC === DC.replace(/\/.*$/, "") : aC === DC
        }))
      }
      return !0
    }
  },
  6126: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => kD
    });
    var oC = lC(81),
      aC = lC(6128),
      PC = lC.n(aC);

    function AC(CC, DC, lC, oC) {
      return new(lC || (lC = Promise))((function(aC, PC) {
        function AC(CC) {
          try {
            LC(oC.next(CC))
          } catch (DC) {
            PC(DC)
          }
        }

        function KC(CC) {
          try {
            LC(oC.throw(CC))
          } catch (DC) {
            PC(DC)
          }
        }

        function LC(CC) {
          var DC;
          CC.done ? aC(CC.value) : (DC = CC.value, DC instanceof lC ? DC : new lC((function(CC) {
            CC(DC)
          }))).then(AC, KC)
        }
        LC((oC = oC.apply(CC, DC || [])).next())
      }))
    }

    function KC(CC, DC) {
      var lC, oC, aC, PC, AC = {
        label: 0,
        sent: function() {
          if (1 & aC[0]) throw aC[1];
          return aC[1]
        },
        trys: [],
        ops: []
      };
      return PC = {
        next: KC(0),
        throw: KC(1),
        return: KC(2)
      }, "function" === typeof Symbol && (PC[Symbol.iterator] = function() {
        return this
      }), PC;

      function KC(KC) {
        return function(LC) {
          return function(KC) {
            if (lC) throw new TypeError("Generator is already executing.");
            for (; PC && (PC = 0, KC[0] && (AC = 0)), AC;) try {
              if (lC = 1, oC && (aC = 2 & KC[0] ? oC.return : KC[0] ? oC.throw || ((aC = oC.return) && aC.call(oC), 0) : oC.next) && !(aC = aC.call(oC, KC[1])).done) return aC;
              switch (oC = 0, aC && (KC = [2 & KC[0], aC.value]), KC[0]) {
                case 0:
                case 1:
                  aC = KC;
                  break;
                case 4:
                  return AC.label++, {
                    value: KC[1],
                    done: !1
                  };
                case 5:
                  AC.label++, oC = KC[1], KC = [0];
                  continue;
                case 7:
                  KC = AC.ops.pop(), AC.trys.pop();
                  continue;
                default:
                  if (!(aC = (aC = AC.trys).length > 0 && aC[aC.length - 1]) && (6 === KC[0] || 2 === KC[0])) {
                    AC = 0;
                    continue
                  }
                  if (3 === KC[0] && (!aC || KC[1] > aC[0] && KC[1] < aC[3])) {
                    AC.label = KC[1];
                    break
                  }
                  if (6 === KC[0] && AC.label < aC[1]) {
                    AC.label = aC[1], aC = KC;
                    break
                  }
                  if (aC && AC.label < aC[2]) {
                    AC.label = aC[2], AC.ops.push(KC);
                    break
                  }
                  aC[2] && AC.ops.pop(), AC.trys.pop();
                  continue
              }
              KC = DC.call(CC, AC)
            } catch (LC) {
              KC = [6, LC], oC = 0
            } finally {
              lC = aC = 0
            }
            if (5 & KC[0]) throw KC[1];
            return {
              value: KC[0] ? KC[1] : void 0,
              done: !0
            }
          }([KC, LC])
        }
      }
    }
    Object.create;

    function LC(CC, DC) {
      var lC = "function" === typeof Symbol && CC[Symbol.iterator];
      if (!lC) return CC;
      var oC, aC, PC = lC.call(CC),
        AC = [];
      try {
        for (;
          (void 0 === DC || DC-- > 0) && !(oC = PC.next()).done;) AC.push(oC.value)
      } catch (KC) {
        aC = {
          error: KC
        }
      } finally {
        try {
          oC && !oC.done && (lC = PC.return) && lC.call(PC)
        } finally {
          if (aC) throw aC.error
        }
      }
      return AC
    }

    function vC(CC, DC, lC) {
      if (lC || 2 === arguments.length)
        for (var oC, aC = 0, PC = DC.length; aC < PC; aC++) !oC && aC in DC || (oC || (oC = Array.prototype.slice.call(DC, 0, aC)), oC[aC] = DC[aC]);
      return CC.concat(oC || Array.prototype.slice.call(DC))
    }
    Object.create;
    "function" === typeof SuppressedError && SuppressedError;
    var bC = new Map([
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
      ["IA", "application/vnd.ms-outlook"]
    ]);

    function cC(CC, DC) {
      var lC = function(CC) {
        var DC = CC.name;
        if (DC && -1 !== DC.lastIndexOf(".") && !CC.type) {
          var lC = DC.split(".").pop().toLowerCase(),
            oC = bC.get(lC);
          oC && Object.defineProperty(CC, "type", {
            value: oC,
            writable: !1,
            configurable: !1,
            enumerable: !0
          })
        }
        return CC
      }(CC);
      if ("string" !== typeof lC.path) {
        var oC = CC.webkitRelativePath;
        Object.defineProperty(lC, "path", {
          value: "string" === typeof DC ? DC : "string" === typeof oC && oC.length > 0 ? oC : CC.name,
          writable: !1,
          configurable: !1,
          enumerable: !0
        })
      }
      return lC
    }
    var hC = [".DS_Store", "Thumbs.db"];

    function kC(CC) {
      return "object" === typeof CC && null !== CC
    }

    function QC(CC) {
      return XC(CC.target.files).map((function(CC) {
        return cC(CC)
      }))
    }

    function rC(CC) {
      return AC(this, void 0, void 0, (function() {
        return KC(this, (function(DC) {
          switch (DC.label) {
            case 0:
              return [4, Promise.all(CC.map((function(CC) {
                return CC.getFile()
              })))];
            case 1:
              return [2, DC.sent().map((function(CC) {
                return cC(CC)
              }))]
          }
        }))
      }))
    }

    function yC(CC, DC) {
      return AC(this, void 0, void 0, (function() {
        var lC;
        return KC(this, (function(oC) {
          switch (oC.label) {
            case 0:
              return CC.items ? (lC = XC(CC.items).filter((function(CC) {
                return "file" === CC.kind
              })), "drop" !== DC ? [2, lC] : [4, Promise.all(lC.map(RC))]) : [3, 2];
            case 1:
              return [2, iC(EC(oC.sent()))];
            case 2:
              return [2, iC(XC(CC.files).map((function(CC) {
                return cC(CC)
              })))]
          }
        }))
      }))
    }

    function iC(CC) {
      return CC.filter((function(CC) {
        return -1 === hC.indexOf(CC.name)
      }))
    }

    function XC(CC) {
      if (null === CC) return [];
      for (var DC = [], lC = 0; lC < CC.length; lC++) {
        var oC = CC[lC];
        DC.push(oC)
      }
      return DC
    }

    function RC(CC) {
      if ("function" !== typeof CC.webkitGetAsEntry) return xC(CC);
      var DC = CC.webkitGetAsEntry();
      return DC && DC.isDirectory ? wC(DC) : xC(CC)
    }

    function EC(CC) {
      return CC.reduce((function(CC, DC) {
        return vC(vC([], LC(CC), !1), LC(Array.isArray(DC) ? EC(DC) : [DC]), !1)
      }), [])
    }

    function xC(CC) {
      var DC = CC.getAsFile();
      if (!DC) return Promise.reject("".concat(CC, " is not a File"));
      var lC = cC(DC);
      return Promise.resolve(lC)
    }

    function nC(CC) {
      return AC(this, void 0, void 0, (function() {
        return KC(this, (function(DC) {
          return [2, CC.isDirectory ? wC(CC) : uC(CC)]
        }))
      }))
    }

    function wC(CC) {
      var DC = CC.createReader();
      return new Promise((function(CC, lC) {
        var oC = [];
        ! function aC() {
          var PC = this;
          DC.readEntries((function(DC) {
            return AC(PC, void 0, void 0, (function() {
              var PC, AC, LC;
              return KC(this, (function(KC) {
                switch (KC.label) {
                  case 0:
                    if (DC.length) return [3, 5];
                    KC.label = 1;
                  case 1:
                    return KC.trys.push([1, 3, , 4]), [4, Promise.all(oC)];
                  case 2:
                    return PC = KC.sent(), CC(PC), [3, 4];
                  case 3:
                    return AC = KC.sent(), lC(AC), [3, 4];
                  case 4:
                    return [3, 6];
                  case 5:
                    LC = Promise.all(DC.map(nC)), oC.push(LC), aC(), KC.label = 6;
                  case 6:
                    return [2]
                }
              }))
            }))
          }), (function(CC) {
            lC(CC)
          }))
        }()
      }))
    }

    function uC(CC) {
      return AC(this, void 0, void 0, (function() {
        return KC(this, (function(DC) {
          return [2, new Promise((function(DC, lC) {
            CC.file((function(lC) {
              var oC = cC(lC, CC.fullPath);
              DC(oC)
            }), (function(CC) {
              lC(CC)
            }))
          }))]
        }))
      }))
    }
    var jC = lC(6137);

    function SC(CC) {
      return function(CC) {
        if (Array.isArray(CC)) return dC(CC)
      }(CC) || function(CC) {
        if ("undefined" !== typeof Symbol && null != CC[Symbol.iterator] || null != CC["@@iterator"]) return Array.from(CC)
      }(CC) || TC(CC) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function BC(CC, DC) {
      var lC = Object.keys(CC);
      if (Object.getOwnPropertySymbols) {
        var oC = Object.getOwnPropertySymbols(CC);
        DC && (oC = oC.filter((function(DC) {
          return Object.getOwnPropertyDescriptor(CC, DC).enumerable
        }))), lC.push.apply(lC, oC)
      }
      return lC
    }

    function sC(CC) {
      for (var DC = 1; DC < arguments.length; DC++) {
        var lC = null != arguments[DC] ? arguments[DC] : {};
        DC % 2 ? BC(Object(lC), !0).forEach((function(DC) {
          ZC(CC, DC, lC[DC])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(CC, Object.getOwnPropertyDescriptors(lC)) : BC(Object(lC)).forEach((function(DC) {
          Object.defineProperty(CC, DC, Object.getOwnPropertyDescriptor(lC, DC))
        }))
      }
      return CC
    }

    function ZC(CC, DC, lC) {
      return DC in CC ? Object.defineProperty(CC, DC, {
        value: lC,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : CC[DC] = lC, CC
    }

    function UC(CC, DC) {
      return function(CC) {
        if (Array.isArray(CC)) return CC
      }(CC) || function(CC, DC) {
        var lC = null == CC ? null : "undefined" !== typeof Symbol && CC[Symbol.iterator] || CC["@@iterator"];
        if (null == lC) return;
        var oC, aC, PC = [],
          AC = !0,
          KC = !1;
        try {
          for (lC = lC.call(CC); !(AC = (oC = lC.next()).done) && (PC.push(oC.value), !DC || PC.length !== DC); AC = !0);
        } catch (LC) {
          KC = !0, aC = LC
        } finally {
          try {
            AC || null == lC.return || lC.return()
          } finally {
            if (KC) throw aC
          }
        }
        return PC
      }(CC, DC) || TC(CC, DC) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function TC(CC, DC) {
      if (CC) {
        if ("string" === typeof CC) return dC(CC, DC);
        var lC = Object.prototype.toString.call(CC).slice(8, -1);
        return "Object" === lC && CC.constructor && (lC = CC.constructor.name), "Map" === lC || "Set" === lC ? Array.from(CC) : "Arguments" === lC || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(lC) ? dC(CC, DC) : void 0
      }
    }

    function dC(CC, DC) {
      (null == DC || DC > CC.length) && (DC = CC.length);
      for (var lC = 0, oC = new Array(DC); lC < DC; lC++) oC[lC] = CC[lC];
      return oC
    }
    var MC = "file-invalid-type",
      IC = "file-too-large",
      eC = "file-too-small",
      qC = "too-many-files",
      tC = function(CC) {
        CC = Array.isArray(CC) && 1 === CC.length ? CC[0] : CC;
        var DC = Array.isArray(CC) ? "one of ".concat(CC.join(", ")) : CC;
        return {
          code: MC,
          message: "File type must be ".concat(DC)
        }
      },
      FC = function(CC) {
        return {
          code: IC,
          message: "File is larger than ".concat(CC, " ").concat(1 === CC ? "byte" : "bytes")
        }
      },
      JC = function(CC) {
        return {
          code: eC,
          message: "File is smaller than ".concat(CC, " ").concat(1 === CC ? "byte" : "bytes")
        }
      },
      OC = {
        code: qC,
        message: "Too many files"
      };

    function VC(CC, DC) {
      var lC = "application/x-moz-file" === CC.type || (0, jC.b)(CC, DC);
      return [lC, lC ? null : tC(DC)]
    }

    function HC(CC, DC, lC) {
      if (WC(CC.size))
        if (WC(DC) && WC(lC)) {
          if (CC.size > lC) return [!1, FC(lC)];
          if (CC.size < DC) return [!1, JC(DC)]
        } else {
          if (WC(DC) && CC.size < DC) return [!1, JC(DC)];
          if (WC(lC) && CC.size > lC) return [!1, FC(lC)]
        } return [!0, null]
    }

    function WC(CC) {
      return void 0 !== CC && null !== CC
    }

    function mC(CC) {
      return "function" === typeof CC.isPropagationStopped ? CC.isPropagationStopped() : "undefined" !== typeof CC.cancelBubble && CC.cancelBubble
    }

    function fC(CC) {
      return CC.dataTransfer ? Array.prototype.some.call(CC.dataTransfer.types, (function(CC) {
        return "Files" === CC || "application/x-moz-file" === CC
      })) : !!CC.target && !!CC.target.files
    }

    function GC(CC) {
      CC.preventDefault()
    }

    function gC() {
      for (var CC = arguments.length, DC = new Array(CC), lC = 0; lC < CC; lC++) DC[lC] = arguments[lC];
      return function(CC) {
        for (var lC = arguments.length, oC = new Array(lC > 1 ? lC - 1 : 0), aC = 1; aC < lC; aC++) oC[aC - 1] = arguments[aC];
        return DC.some((function(DC) {
          return !mC(CC) && DC && DC.apply(void 0, [CC].concat(oC)), mC(CC)
        }))
      }
    }

    function zC(CC) {
      return "audio/*" === CC || "video/*" === CC || "image/*" === CC || "text/*" === CC || /\w+\/[-+.\w]+/g.test(CC)
    }

    function YC(CC) {
      return /^.*\.[\w]+$/.test(CC)
    }
    var NC = ["children"],
      pC = ["open"],
      CD = ["refKey", "role", "onKeyDown", "onFocus", "onBlur", "onClick", "onDragEnter", "onDragOver", "onDragLeave", "onDrop"],
      DD = ["refKey", "onChange", "onClick"];

    function lD(CC) {
      return function(CC) {
        if (Array.isArray(CC)) return PD(CC)
      }(CC) || function(CC) {
        if ("undefined" !== typeof Symbol && null != CC[Symbol.iterator] || null != CC["@@iterator"]) return Array.from(CC)
      }(CC) || aD(CC) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function oD(CC, DC) {
      return function(CC) {
        if (Array.isArray(CC)) return CC
      }(CC) || function(CC, DC) {
        var lC = null == CC ? null : "undefined" !== typeof Symbol && CC[Symbol.iterator] || CC["@@iterator"];
        if (null == lC) return;
        var oC, aC, PC = [],
          AC = !0,
          KC = !1;
        try {
          for (lC = lC.call(CC); !(AC = (oC = lC.next()).done) && (PC.push(oC.value), !DC || PC.length !== DC); AC = !0);
        } catch (LC) {
          KC = !0, aC = LC
        } finally {
          try {
            AC || null == lC.return || lC.return()
          } finally {
            if (KC) throw aC
          }
        }
        return PC
      }(CC, DC) || aD(CC, DC) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function aD(CC, DC) {
      if (CC) {
        if ("string" === typeof CC) return PD(CC, DC);
        var lC = Object.prototype.toString.call(CC).slice(8, -1);
        return "Object" === lC && CC.constructor && (lC = CC.constructor.name), "Map" === lC || "Set" === lC ? Array.from(CC) : "Arguments" === lC || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(lC) ? PD(CC, DC) : void 0
      }
    }

    function PD(CC, DC) {
      (null == DC || DC > CC.length) && (DC = CC.length);
      for (var lC = 0, oC = new Array(DC); lC < DC; lC++) oC[lC] = CC[lC];
      return oC
    }

    function AD(CC, DC) {
      var lC = Object.keys(CC);
      if (Object.getOwnPropertySymbols) {
        var oC = Object.getOwnPropertySymbols(CC);
        DC && (oC = oC.filter((function(DC) {
          return Object.getOwnPropertyDescriptor(CC, DC).enumerable
        }))), lC.push.apply(lC, oC)
      }
      return lC
    }

    function KD(CC) {
      for (var DC = 1; DC < arguments.length; DC++) {
        var lC = null != arguments[DC] ? arguments[DC] : {};
        DC % 2 ? AD(Object(lC), !0).forEach((function(DC) {
          LD(CC, DC, lC[DC])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(CC, Object.getOwnPropertyDescriptors(lC)) : AD(Object(lC)).forEach((function(DC) {
          Object.defineProperty(CC, DC, Object.getOwnPropertyDescriptor(lC, DC))
        }))
      }
      return CC
    }

    function LD(CC, DC, lC) {
      return DC in CC ? Object.defineProperty(CC, DC, {
        value: lC,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : CC[DC] = lC, CC
    }

    function vD(CC, DC) {
      if (null == CC) return {};
      var lC, oC, aC = function(CC, DC) {
        if (null == CC) return {};
        var lC, oC, aC = {},
          PC = Object.keys(CC);
        for (oC = 0; oC < PC.length; oC++) lC = PC[oC], DC.indexOf(lC) >= 0 || (aC[lC] = CC[lC]);
        return aC
      }(CC, DC);
      if (Object.getOwnPropertySymbols) {
        var PC = Object.getOwnPropertySymbols(CC);
        for (oC = 0; oC < PC.length; oC++) lC = PC[oC], DC.indexOf(lC) >= 0 || Object.prototype.propertyIsEnumerable.call(CC, lC) && (aC[lC] = CC[lC])
      }
      return aC
    }
    var bD = (0, oC.forwardRef)((function(CC, DC) {
      var lC = CC.children,
        aC = kD(vD(CC, NC)),
        PC = aC.open,
        AC = vD(aC, pC);
      return (0, oC.useImperativeHandle)(DC, (function() {
        return {
          open: PC
        }
      }), [PC]), oC.createElement(oC.Fragment, null, lC(KD(KD({}, AC), {}, {
        open: PC
      })))
    }));
    bD.displayName = "Dropzone";
    var cD = {
      disabled: !1,
      getFilesFromEvent: function(CC) {
        return AC(this, void 0, void 0, (function() {
          return KC(this, (function(DC) {
            return kC(CC) && kC(CC.dataTransfer) ? [2, yC(CC.dataTransfer, CC.type)] : function(CC) {
              return kC(CC) && kC(CC.target)
            }(CC) ? [2, QC(CC)] : Array.isArray(CC) && CC.every((function(CC) {
              return "getFile" in CC && "function" === typeof CC.getFile
            })) ? [2, rC(CC)] : [2, []]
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
    bD.defaultProps = cD, bD.propTypes = {
      children: PC().func,
      accept: PC().objectOf(PC().arrayOf(PC().string)),
      multiple: PC().bool,
      preventDropOnDocument: PC().bool,
      noClick: PC().bool,
      noKeyboard: PC().bool,
      noDrag: PC().bool,
      noDragEventsBubbling: PC().bool,
      minSize: PC().number,
      maxSize: PC().number,
      maxFiles: PC().number,
      disabled: PC().bool,
      getFilesFromEvent: PC().func,
      onFileDialogCancel: PC().func,
      onFileDialogOpen: PC().func,
      useFsAccessApi: PC().bool,
      autoFocus: PC().bool,
      onDragEnter: PC().func,
      onDragLeave: PC().func,
      onDragOver: PC().func,
      onDrop: PC().func,
      onDropAccepted: PC().func,
      onDropRejected: PC().func,
      onError: PC().func,
      validator: PC().func
    };
    var hD = {
      WJ: !1,
      isFileDialogActive: !1,
      isDragActive: !1,
      isDragAccept: !1,
      isDragReject: !1,
      acceptedFiles: [],
      fileRejections: []
    };

    function kD() {
      var CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        DC = KD(KD({}, cD), CC),
        lC = DC.accept,
        aC = DC.disabled,
        PC = DC.getFilesFromEvent,
        AC = DC.maxSize,
        KC = DC.minSize,
        LC = DC.multiple,
        vC = DC.maxFiles,
        bC = DC.onDragEnter,
        cC = DC.onDragLeave,
        hC = DC.onDragOver,
        kC = DC.onDrop,
        QC = DC.onDropAccepted,
        rC = DC.onDropRejected,
        yC = DC.onFileDialogCancel,
        iC = DC.onFileDialogOpen,
        XC = DC.useFsAccessApi,
        RC = DC.autoFocus,
        EC = DC.preventDropOnDocument,
        xC = DC.noClick,
        nC = DC.noKeyboard,
        wC = DC.noDrag,
        uC = DC.noDragEventsBubbling,
        jC = DC.onError,
        BC = DC.validator,
        TC = (0, oC.useMemo)((function() {
          return function(CC) {
            if (WC(CC)) return Object.entries(CC).reduce((function(CC, DC) {
              var lC = UC(DC, 2),
                oC = lC[0],
                aC = lC[1];
              return [].concat(SC(CC), [oC], SC(aC))
            }), []).filter((function(CC) {
              return zC(CC) || YC(CC)
            })).join(",")
          }(lC)
        }), [lC]),
        dC = (0, oC.useMemo)((function() {
          return function(CC) {
            return WC(CC) ? [{
              description: "Files",
              accept: Object.entries(CC).filter((function(CC) {
                var DC = UC(CC, 2),
                  lC = DC[0],
                  oC = DC[1],
                  aC = !0;
                return zC(lC) || (console.warn('Skipped "'.concat(lC, '" because it is not a valid MIME type. Check https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types/Common_types for a list of valid MIME types.')), aC = !1), Array.isArray(oC) && oC.every(YC) || (console.warn('Skipped "'.concat(lC, '" because an invalid file extension was provided.')), aC = !1), aC
              })).reduce((function(CC, DC) {
                var lC = UC(DC, 2),
                  oC = lC[0],
                  aC = lC[1];
                return sC(sC({}, CC), {}, ZC({}, oC, aC))
              }), {})
            }] : CC
          }(lC)
        }), [lC]),
        MC = (0, oC.useMemo)((function() {
          return "function" === typeof iC ? iC : rD
        }), [iC]),
        IC = (0, oC.useMemo)((function() {
          return "function" === typeof yC ? yC : rD
        }), [yC]),
        eC = (0, oC.useRef)(null),
        qC = (0, oC.useRef)(null),
        tC = oD((0, oC.useReducer)(QD, hD), 2),
        FC = tC[0],
        JC = tC[1],
        NC = FC.WJ,
        pC = FC.isFileDialogActive,
        aD = (0, oC.useRef)("undefined" !== typeof window && window.isSecureContext && XC && "showOpenFilePicker" in window),
        PD = function() {
          !aD.current && pC && setTimeout((function() {
            qC.current && (qC.current.files.length || (JC({
              type: "closeDialog"
            }), IC()))
          }), 300)
        };
      (0, oC.useEffect)((function() {
        return window.addEventListener("focus", PD, !1),
          function() {
            window.removeEventListener("focus", PD, !1)
          }
      }), [qC, pC, IC, aD]);
      var AD = (0, oC.useRef)([]),
        bD = function(CC) {
          eC.current && eC.current.contains(CC.target) || (CC.preventDefault(), AD.current = [])
        };
      (0, oC.useEffect)((function() {
        return EC && (document.addEventListener("dragover", GC, !1), document.addEventListener("drop", bD, !1)),
          function() {
            EC && (document.removeEventListener("dragover", GC), document.removeEventListener("drop", bD))
          }
      }), [eC, EC]), (0, oC.useEffect)((function() {
        return !aC && RC && eC.current && eC.current.focus(),
          function() {}
      }), [eC, RC, aC]);
      var kD = (0, oC.useCallback)((function(CC) {
          jC ? jC(CC) : console.error(CC)
        }), [jC]),
        yD = (0, oC.useCallback)((function(CC) {
          CC.preventDefault(), CC.persist(), ZD(CC), AD.current = [].concat(lD(AD.current), [CC.target]), fC(CC) && Promise.resolve(PC(CC)).then((function(DC) {
            if (!mC(CC) || uC) {
              var lC = DC.length,
                oC = lC > 0 && function(CC) {
                  var DC = CC.files,
                    lC = CC.accept,
                    oC = CC.minSize,
                    aC = CC.maxSize,
                    PC = CC.multiple,
                    AC = CC.maxFiles,
                    KC = CC.validator;
                  return !(!PC && DC.length > 1 || PC && AC >= 1 && DC.length > AC) && DC.every((function(CC) {
                    var DC = UC(VC(CC, lC), 1)[0],
                      PC = UC(HC(CC, oC, aC), 1)[0],
                      AC = KC ? KC(CC) : null;
                    return DC && PC && !AC
                  }))
                }({
                  files: DC,
                  accept: TC,
                  minSize: KC,
                  maxSize: AC,
                  multiple: LC,
                  maxFiles: vC,
                  validator: BC
                });
              JC({
                isDragAccept: oC,
                isDragReject: lC > 0 && !oC,
                isDragActive: !0,
                type: "setDraggedFiles"
              }), bC && bC(CC)
            }
          })).catch((function(CC) {
            return kD(CC)
          }))
        }), [PC, bC, kD, uC, TC, KC, AC, LC, vC, BC]),
        iD = (0, oC.useCallback)((function(CC) {
          CC.preventDefault(), CC.persist(), ZD(CC);
          var DC = fC(CC);
          if (DC && CC.dataTransfer) try {
            CC.dataTransfer.dropEffect = "copy"
          } catch (lC) {}
          return DC && hC && hC(CC), !1
        }), [hC, uC]),
        XD = (0, oC.useCallback)((function(CC) {
          CC.preventDefault(), CC.persist(), ZD(CC);
          var DC = AD.current.filter((function(CC) {
              return eC.current && eC.current.contains(CC)
            })),
            lC = DC.indexOf(CC.target); - 1 !== lC && DC.splice(lC, 1), AD.current = DC, DC.length > 0 || (JC({
            type: "setDraggedFiles",
            isDragActive: !1,
            isDragAccept: !1,
            isDragReject: !1
          }), fC(CC) && cC && cC(CC))
        }), [eC, cC, uC]),
        RD = (0, oC.useCallback)((function(CC, DC) {
          var lC = [],
            oC = [];
          CC.forEach((function(CC) {
            var DC = oD(VC(CC, TC), 2),
              aC = DC[0],
              PC = DC[1],
              LC = oD(HC(CC, KC, AC), 2),
              vC = LC[0],
              bC = LC[1],
              cC = BC ? BC(CC) : null;
            if (aC && vC && !cC) lC.push(CC);
            else {
              var hC = [PC, bC];
              cC && (hC = hC.concat(cC)), oC.push({
                file: CC,
                errors: hC.filter((function(CC) {
                  return CC
                }))
              })
            }
          })), (!LC && lC.length > 1 || LC && vC >= 1 && lC.length > vC) && (lC.forEach((function(CC) {
            oC.push({
              file: CC,
              errors: [OC]
            })
          })), lC.splice(0)), JC({
            acceptedFiles: lC,
            fileRejections: oC,
            type: "setFiles"
          }), kC && kC(lC, oC, DC), oC.length > 0 && rC && rC(oC, DC), lC.length > 0 && QC && QC(lC, DC)
        }), [JC, LC, TC, KC, AC, vC, kC, QC, rC, BC]),
        ED = (0, oC.useCallback)((function(CC) {
          CC.preventDefault(), CC.persist(), ZD(CC), AD.current = [], fC(CC) && Promise.resolve(PC(CC)).then((function(DC) {
            mC(CC) && !uC || RD(DC, CC)
          })).catch((function(CC) {
            return kD(CC)
          })), JC({
            type: "reset"
          })
        }), [PC, RD, kD, uC]),
        xD = (0, oC.useCallback)((function() {
          if (aD.current) {
            JC({
              type: "openDialog"
            }), MC();
            var CC = {
              multiple: LC,
              types: dC
            };
            window.showOpenFilePicker(CC).then((function(CC) {
              return PC(CC)
            })).then((function(CC) {
              RD(CC, null), JC({
                type: "closeDialog"
              })
            })).catch((function(CC) {
              var DC;
              (DC = CC) instanceof DOMException && ("AbortError" === DC.name || DC.code === DC.ABORT_ERR) ? (IC(CC), JC({
                type: "closeDialog"
              })) : ! function(CC) {
                return CC instanceof DOMException && ("SecurityError" === CC.name || CC.code === CC.SECURITY_ERR)
              }(CC) ? kD(CC) : (aD.current = !1, qC.current ? (qC.current.value = null, qC.current.click()) : kD(new Error("Cannot open the file picker because the https://developer.mozilla.org/en-US/docs/Web/API/File_System_Access_API is not supported and no <input> was provided.")))
            }))
          } else qC.current && (JC({
            type: "openDialog"
          }), MC(), qC.current.value = null, qC.current.click())
        }), [JC, MC, IC, XC, RD, kD, dC, LC]),
        nD = (0, oC.useCallback)((function(CC) {
          eC.current && eC.current.isEqualNode(CC.target) && (" " !== CC.key && "Enter" !== CC.key && 32 !== CC.keyCode && 13 !== CC.keyCode || (CC.preventDefault(), xD()))
        }), [eC, xD]),
        wD = (0, oC.useCallback)((function() {
          JC({
            type: "focus"
          })
        }), []),
        uD = (0, oC.useCallback)((function() {
          JC({
            type: "blur"
          })
        }), []),
        jD = (0, oC.useCallback)((function() {
          xC || (! function() {
            var CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window.navigator.userAgent;
            return function(CC) {
              return -1 !== CC.indexOf("MSIE") || -1 !== CC.indexOf("Trident/")
            }(CC) || function(CC) {
              return -1 !== CC.indexOf("Edge/")
            }(CC)
          }() ? xD() : setTimeout(xD, 0))
        }), [xC, xD]),
        SD = function(CC) {
          return aC ? null : CC
        },
        BD = function(CC) {
          return nC ? null : SD(CC)
        },
        sD = function(CC) {
          return wC ? null : SD(CC)
        },
        ZD = function(CC) {
          uC && CC.stopPropagation()
        },
        UD = (0, oC.useMemo)((function() {
          return function() {
            var CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
              DC = CC.refKey,
              lC = void 0 === DC ? "ref" : DC,
              oC = CC.role,
              PC = CC.onKeyDown,
              AC = CC.onFocus,
              KC = CC.onBlur,
              LC = CC.onClick,
              vC = CC.onDragEnter,
              bC = CC.onDragOver,
              cC = CC.onDragLeave,
              hC = CC.onDrop,
              kC = vD(CC, CD);
            return KD(KD(LD({
              onKeyDown: BD(gC(PC, nD)),
              onFocus: BD(gC(AC, wD)),
              onBlur: BD(gC(KC, uD)),
              onClick: SD(gC(LC, jD)),
              onDragEnter: sD(gC(vC, yD)),
              onDragOver: sD(gC(bC, iD)),
              onDragLeave: sD(gC(cC, XD)),
              onDrop: sD(gC(hC, ED)),
              role: "string" === typeof oC && "" !== oC ? oC : "presentation"
            }, lC, eC), aC || nC ? {} : {
              tabIndex: 0
            }), kC)
          }
        }), [eC, nD, wD, uD, jD, yD, iD, XD, ED, nC, wC, aC]),
        TD = (0, oC.useCallback)((function(CC) {
          CC.stopPropagation()
        }), []),
        dD = (0, oC.useMemo)((function() {
          return function() {
            var CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
              DC = CC.refKey,
              lC = void 0 === DC ? "ref" : DC,
              oC = CC.onChange,
              aC = CC.onClick,
              PC = vD(CC, DD);
            return KD(KD({}, LD({
              accept: TC,
              multiple: LC,
              type: "file",
              style: {
                display: "none"
              },
              onChange: SD(gC(oC, ED)),
              onClick: SD(gC(aC, TD)),
              tabIndex: -1
            }, lC, qC)), PC)
          }
        }), [qC, lC, LC, ED, aC]);
      return KD(KD({}, FC), {}, {
        WJ: NC && !aC,
        getRootProps: UD,
        getInputProps: dD,
        rootRef: eC,
        inputRef: qC,
        open: SD(xD)
      })
    }

    function QD(CC, DC) {
      switch (DC.type) {
        case "focus":
          return KD(KD({}, CC), {}, {
            WJ: !0
          });
        case "blur":
          return KD(KD({}, CC), {}, {
            WJ: !1
          });
        case "openDialog":
          return KD(KD({}, hD), {}, {
            isFileDialogActive: !0
          });
        case "closeDialog":
          return KD(KD({}, CC), {}, {
            isFileDialogActive: !1
          });
        case "setDraggedFiles":
          return KD(KD({}, CC), {}, {
            isDragActive: DC.isDragActive,
            isDragAccept: DC.isDragAccept,
            isDragReject: DC.isDragReject
          });
        case "setFiles":
          return KD(KD({}, CC), {}, {
            acceptedFiles: DC.acceptedFiles,
            fileRejections: DC.fileRejections
          });
        case "reset":
          return KD({}, hD);
        default:
          return CC
      }
    }

    function rD() {}
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);