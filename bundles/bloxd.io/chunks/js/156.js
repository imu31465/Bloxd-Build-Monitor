export const id = 156;
export const ids = [156];
export const modules = {
  7981: (ww, Pw) => {
    Pw.e = function(ww, Pw) {
      if (ww && Pw) {
        var Uw = Array.isArray(Pw) ? Pw : Pw.split(","),
          Fw = ww.name || "",
          Dw = (ww.type || "").toLowerCase(),
          uw = Dw.replace(/\/.*$/, "");
        return Uw.some((function(ww) {
          var Pw = ww.trim().toLowerCase();
          return "." === Pw.charAt(0) ? Fw.toLowerCase().endsWith(Pw) : Pw.endsWith("/*") ? uw === Pw.replace(/\/.*$/, "") : Dw === Pw
        }))
      }
      return !0
    }
  },
  7963: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => hP
    });
    var Fw = Uw(76),
      Dw = Uw(7966),
      uw = Uw.n(Dw);

    function jw(ww, Pw, Uw, Fw) {
      return new(Uw || (Uw = Promise))((function(Dw, uw) {
        function jw(ww) {
          try {
            ow(Fw.next(ww))
          } catch (Pw) {
            uw(Pw)
          }
        }

        function pw(ww) {
          try {
            ow(Fw.throw(ww))
          } catch (Pw) {
            uw(Pw)
          }
        }

        function ow(ww) {
          var Pw;
          ww.done ? Dw(ww.value) : (Pw = ww.value, Pw instanceof Uw ? Pw : new Uw((function(ww) {
            ww(Pw)
          }))).then(jw, pw)
        }
        ow((Fw = Fw.apply(ww, Pw || [])).next())
      }))
    }

    function pw(ww, Pw) {
      var Uw, Fw, Dw, uw, jw = {
        label: 0,
        sent: function() {
          if (1 & Dw[0]) throw Dw[1];
          return Dw[1]
        },
        trys: [],
        ops: []
      };
      return uw = {
        next: pw(0),
        throw: pw(1),
        return: pw(2)
      }, "function" === typeof Symbol && (uw[Symbol.iterator] = function() {
        return this
      }), uw;

      function pw(pw) {
        return function(ow) {
          return function(pw) {
            if (Uw) throw new TypeError("Generator is already executing.");
            for (; uw && (uw = 0, pw[0] && (jw = 0)), jw;) try {
              if (Uw = 1, Fw && (Dw = 2 & pw[0] ? Fw.return : pw[0] ? Fw.throw || ((Dw = Fw.return) && Dw.call(Fw), 0) : Fw.next) && !(Dw = Dw.call(Fw, pw[1])).done) return Dw;
              switch (Fw = 0, Dw && (pw = [2 & pw[0], Dw.value]), pw[0]) {
                case 0:
                case 1:
                  Dw = pw;
                  break;
                case 4:
                  return jw.label++, {
                    value: pw[1],
                    done: !1
                  };
                case 5:
                  jw.label++, Fw = pw[1], pw = [0];
                  continue;
                case 7:
                  pw = jw.ops.pop(), jw.trys.pop();
                  continue;
                default:
                  if (!(Dw = (Dw = jw.trys).length > 0 && Dw[Dw.length - 1]) && (6 === pw[0] || 2 === pw[0])) {
                    jw = 0;
                    continue
                  }
                  if (3 === pw[0] && (!Dw || pw[1] > Dw[0] && pw[1] < Dw[3])) {
                    jw.label = pw[1];
                    break
                  }
                  if (6 === pw[0] && jw.label < Dw[1]) {
                    jw.label = Dw[1], Dw = pw;
                    break
                  }
                  if (Dw && jw.label < Dw[2]) {
                    jw.label = Dw[2], jw.ops.push(pw);
                    break
                  }
                  Dw[2] && jw.ops.pop(), jw.trys.pop();
                  continue
              }
              pw = Pw.call(ww, jw)
            } catch (ow) {
              pw = [6, ow], Fw = 0
            } finally {
              Uw = Dw = 0
            }
            if (5 & pw[0]) throw pw[1];
            return {
              value: pw[0] ? pw[1] : void 0,
              done: !0
            }
          }([pw, ow])
        }
      }
    }
    Object.create;

    function ow(ww, Pw) {
      var Uw = "function" === typeof Symbol && ww[Symbol.iterator];
      if (!Uw) return ww;
      var Fw, Dw, uw = Uw.call(ww),
        jw = [];
      try {
        for (;
          (void 0 === Pw || Pw-- > 0) && !(Fw = uw.next()).done;) jw.push(Fw.value)
      } catch (pw) {
        Dw = {
          error: pw
        }
      } finally {
        try {
          Fw && !Fw.done && (Uw = uw.return) && Uw.call(uw)
        } finally {
          if (Dw) throw Dw.error
        }
      }
      return jw
    }

    function Lw(ww, Pw, Uw) {
      if (Uw || 2 === arguments.length)
        for (var Fw, Dw = 0, uw = Pw.length; Dw < uw; Dw++) !Fw && Dw in Pw || (Fw || (Fw = Array.prototype.slice.call(Pw, 0, Dw)), Fw[Dw] = Pw[Dw]);
      return ww.concat(Fw || Array.prototype.slice.call(Pw))
    }
    Object.create;
    "function" === typeof SuppressedError && SuppressedError;
    var Kw = new Map([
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
      ["Uj", "application/vnd.ms-outlook"]
    ]);

    function tw(ww, Pw) {
      var Uw = function(ww) {
        var Pw = ww.name;
        if (Pw && -1 !== Pw.lastIndexOf(".") && !ww.type) {
          var Uw = Pw.split(".").pop().toLowerCase(),
            Fw = Kw.get(Uw);
          Fw && Object.defineProperty(ww, "type", {
            value: Fw,
            writable: !1,
            configurable: !1,
            enumerable: !0
          })
        }
        return ww
      }(ww);
      if ("string" !== typeof Uw.path) {
        var Fw = ww.webkitRelativePath;
        Object.defineProperty(Uw, "path", {
          value: "string" === typeof Pw ? Pw : "string" === typeof Fw && Fw.length > 0 ? Fw : ww.name,
          writable: !1,
          configurable: !1,
          enumerable: !0
        })
      }
      return Uw
    }
    var ew = [".DS_Store", "Thumbs.db"];

    function Qw(ww) {
      return "object" === typeof ww && null !== ww
    }

    function hw(ww) {
      return Ww(ww.target.files).map((function(ww) {
        return tw(ww)
      }))
    }

    function Ew(ww) {
      return jw(this, void 0, void 0, (function() {
        return pw(this, (function(Pw) {
          switch (Pw.label) {
            case 0:
              return [4, Promise.all(ww.map((function(ww) {
                return ww.getFile()
              })))];
            case 1:
              return [2, Pw.sent().map((function(ww) {
                return tw(ww)
              }))]
          }
        }))
      }))
    }

    function Zw(ww, Pw) {
      return jw(this, void 0, void 0, (function() {
        var Uw;
        return pw(this, (function(Fw) {
          switch (Fw.label) {
            case 0:
              return ww.items ? (Uw = Ww(ww.items).filter((function(ww) {
                return "file" === ww.kind
              })), "drop" !== Pw ? [2, Uw] : [4, Promise.all(Uw.map(nw))]) : [3, 2];
            case 1:
              return [2, gw(sw(Fw.sent()))];
            case 2:
              return [2, gw(Ww(ww.files).map((function(ww) {
                return tw(ww)
              })))]
          }
        }))
      }))
    }

    function gw(ww) {
      return ww.filter((function(ww) {
        return -1 === ew.indexOf(ww.name)
      }))
    }

    function Ww(ww) {
      if (null === ww) return [];
      for (var Pw = [], Uw = 0; Uw < ww.length; Uw++) {
        var Fw = ww[Uw];
        Pw.push(Fw)
      }
      return Pw
    }

    function nw(ww) {
      if ("function" !== typeof ww.webkitGetAsEntry) return aw(ww);
      var Pw = ww.webkitGetAsEntry();
      return Pw && Pw.isDirectory ? lw(Pw) : aw(ww)
    }

    function sw(ww) {
      return ww.reduce((function(ww, Pw) {
        return Lw(Lw([], ow(ww), !1), ow(Array.isArray(Pw) ? sw(Pw) : [Pw]), !1)
      }), [])
    }

    function aw(ww) {
      var Pw = ww.getAsFile();
      if (!Pw) return Promise.reject("".concat(ww, " is not a File"));
      var Uw = tw(Pw);
      return Promise.resolve(Uw)
    }

    function Aw(ww) {
      return jw(this, void 0, void 0, (function() {
        return pw(this, (function(Pw) {
          return [2, ww.isDirectory ? lw(ww) : dw(ww)]
        }))
      }))
    }

    function lw(ww) {
      var Pw = ww.createReader();
      return new Promise((function(ww, Uw) {
        var Fw = [];
        ! function Dw() {
          var uw = this;
          Pw.readEntries((function(Pw) {
            return jw(uw, void 0, void 0, (function() {
              var uw, jw, ow;
              return pw(this, (function(pw) {
                switch (pw.label) {
                  case 0:
                    if (Pw.length) return [3, 5];
                    pw.label = 1;
                  case 1:
                    return pw.trys.push([1, 3, , 4]), [4, Promise.all(Fw)];
                  case 2:
                    return uw = pw.sent(), ww(uw), [3, 4];
                  case 3:
                    return jw = pw.sent(), Uw(jw), [3, 4];
                  case 4:
                    return [3, 6];
                  case 5:
                    ow = Promise.all(Pw.map(Aw)), Fw.push(ow), Dw(), pw.label = 6;
                  case 6:
                    return [2]
                }
              }))
            }))
          }), (function(ww) {
            Uw(ww)
          }))
        }()
      }))
    }

    function dw(ww) {
      return jw(this, void 0, void 0, (function() {
        return pw(this, (function(Pw) {
          return [2, new Promise((function(Pw, Uw) {
            ww.file((function(Uw) {
              var Fw = tw(Uw, ww.fullPath);
              Pw(Fw)
            }), (function(ww) {
              Uw(ww)
            }))
          }))]
        }))
      }))
    }
    var Hw = Uw(7981);

    function qw(ww) {
      return function(ww) {
        if (Array.isArray(ww)) return Yw(ww)
      }(ww) || function(ww) {
        if ("undefined" !== typeof Symbol && null != ww[Symbol.iterator] || null != ww["@@iterator"]) return Array.from(ww)
      }(ww) || zw(ww) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Mw(ww, Pw) {
      var Uw = Object.keys(ww);
      if (Object.getOwnPropertySymbols) {
        var Fw = Object.getOwnPropertySymbols(ww);
        Pw && (Fw = Fw.filter((function(Pw) {
          return Object.getOwnPropertyDescriptor(ww, Pw).enumerable
        }))), Uw.push.apply(Uw, Fw)
      }
      return Uw
    }

    function mw(ww) {
      for (var Pw = 1; Pw < arguments.length; Pw++) {
        var Uw = null != arguments[Pw] ? arguments[Pw] : {};
        Pw % 2 ? Mw(Object(Uw), !0).forEach((function(Pw) {
          fw(ww, Pw, Uw[Pw])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ww, Object.getOwnPropertyDescriptors(Uw)) : Mw(Object(Uw)).forEach((function(Pw) {
          Object.defineProperty(ww, Pw, Object.getOwnPropertyDescriptor(Uw, Pw))
        }))
      }
      return ww
    }

    function fw(ww, Pw, Uw) {
      return Pw in ww ? Object.defineProperty(ww, Pw, {
        value: Uw,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ww[Pw] = Uw, ww
    }

    function Bw(ww, Pw) {
      return function(ww) {
        if (Array.isArray(ww)) return ww
      }(ww) || function(ww, Pw) {
        var Uw = null == ww ? null : "undefined" !== typeof Symbol && ww[Symbol.iterator] || ww["@@iterator"];
        if (null == Uw) return;
        var Fw, Dw, uw = [],
          jw = !0,
          pw = !1;
        try {
          for (Uw = Uw.call(ww); !(jw = (Fw = Uw.next()).done) && (uw.push(Fw.value), !Pw || uw.length !== Pw); jw = !0);
        } catch (ow) {
          pw = !0, Dw = ow
        } finally {
          try {
            jw || null == Uw.return || Uw.return()
          } finally {
            if (pw) throw Dw
          }
        }
        return uw
      }(ww, Pw) || zw(ww, Pw) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function zw(ww, Pw) {
      if (ww) {
        if ("string" === typeof ww) return Yw(ww, Pw);
        var Uw = Object.prototype.toString.call(ww).slice(8, -1);
        return "Object" === Uw && ww.constructor && (Uw = ww.constructor.name), "Map" === Uw || "Set" === Uw ? Array.from(ww) : "Arguments" === Uw || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Uw) ? Yw(ww, Pw) : void 0
      }
    }

    function Yw(ww, Pw) {
      (null == Pw || Pw > ww.length) && (Pw = ww.length);
      for (var Uw = 0, Fw = new Array(Pw); Uw < Pw; Uw++) Fw[Uw] = ww[Uw];
      return Fw
    }
    var Sw = "file-invalid-type",
      iw = "file-too-large",
      kw = "file-too-small",
      xw = "too-many-files",
      Gw = function(ww) {
        ww = Array.isArray(ww) && 1 === ww.length ? ww[0] : ww;
        var Pw = Array.isArray(ww) ? "one of ".concat(ww.join(", ")) : ww;
        return {
          code: Sw,
          message: "File type must be ".concat(Pw)
        }
      },
      vw = function(ww) {
        return {
          code: iw,
          message: "File is larger than ".concat(ww, " ").concat(1 === ww ? "byte" : "bytes")
        }
      },
      Cw = function(ww) {
        return {
          code: kw,
          message: "File is smaller than ".concat(ww, " ").concat(1 === ww ? "byte" : "bytes")
        }
      },
      yw = {
        code: xw,
        message: "Too many files"
      };

    function Rw(ww, Pw) {
      var Uw = "application/x-moz-file" === ww.type || (0, Hw.e)(ww, Pw);
      return [Uw, Uw ? null : Gw(Pw)]
    }

    function Ow(ww, Pw, Uw) {
      if (Tw(ww.size))
        if (Tw(Pw) && Tw(Uw)) {
          if (ww.size > Uw) return [!1, vw(Uw)];
          if (ww.size < Pw) return [!1, Cw(Pw)]
        } else {
          if (Tw(Pw) && ww.size < Pw) return [!1, Cw(Pw)];
          if (Tw(Uw) && ww.size > Uw) return [!1, vw(Uw)]
        } return [!0, null]
    }

    function Tw(ww) {
      return void 0 !== ww && null !== ww
    }

    function Jw(ww) {
      return "function" === typeof ww.isPropagationStopped ? ww.isPropagationStopped() : "undefined" !== typeof ww.cancelBubble && ww.cancelBubble
    }

    function Vw(ww) {
      return ww.dataTransfer ? Array.prototype.some.call(ww.dataTransfer.types, (function(ww) {
        return "Files" === ww || "application/x-moz-file" === ww
      })) : !!ww.target && !!ww.target.files
    }

    function rw(ww) {
      ww.preventDefault()
    }

    function Iw() {
      for (var ww = arguments.length, Pw = new Array(ww), Uw = 0; Uw < ww; Uw++) Pw[Uw] = arguments[Uw];
      return function(ww) {
        for (var Uw = arguments.length, Fw = new Array(Uw > 1 ? Uw - 1 : 0), Dw = 1; Dw < Uw; Dw++) Fw[Dw - 1] = arguments[Dw];
        return Pw.some((function(Pw) {
          return !Jw(ww) && Pw && Pw.apply(void 0, [ww].concat(Fw)), Jw(ww)
        }))
      }
    }

    function Xw(ww) {
      return "audio/*" === ww || "video/*" === ww || "image/*" === ww || "text/*" === ww || /\w+\/[-+.\w]+/g.test(ww)
    }

    function Nw(ww) {
      return /^.*\.[\w]+$/.test(ww)
    }
    var bw = ["children"],
      wP = ["open"],
      PP = ["refKey", "role", "onKeyDown", "onFocus", "onBlur", "onClick", "onDragEnter", "onDragOver", "onDragLeave", "onDrop"],
      UP = ["refKey", "onChange", "onClick"];

    function FP(ww) {
      return function(ww) {
        if (Array.isArray(ww)) return jP(ww)
      }(ww) || function(ww) {
        if ("undefined" !== typeof Symbol && null != ww[Symbol.iterator] || null != ww["@@iterator"]) return Array.from(ww)
      }(ww) || uP(ww) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function DP(ww, Pw) {
      return function(ww) {
        if (Array.isArray(ww)) return ww
      }(ww) || function(ww, Pw) {
        var Uw = null == ww ? null : "undefined" !== typeof Symbol && ww[Symbol.iterator] || ww["@@iterator"];
        if (null == Uw) return;
        var Fw, Dw, uw = [],
          jw = !0,
          pw = !1;
        try {
          for (Uw = Uw.call(ww); !(jw = (Fw = Uw.next()).done) && (uw.push(Fw.value), !Pw || uw.length !== Pw); jw = !0);
        } catch (ow) {
          pw = !0, Dw = ow
        } finally {
          try {
            jw || null == Uw.return || Uw.return()
          } finally {
            if (pw) throw Dw
          }
        }
        return uw
      }(ww, Pw) || uP(ww, Pw) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function uP(ww, Pw) {
      if (ww) {
        if ("string" === typeof ww) return jP(ww, Pw);
        var Uw = Object.prototype.toString.call(ww).slice(8, -1);
        return "Object" === Uw && ww.constructor && (Uw = ww.constructor.name), "Map" === Uw || "Set" === Uw ? Array.from(ww) : "Arguments" === Uw || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Uw) ? jP(ww, Pw) : void 0
      }
    }

    function jP(ww, Pw) {
      (null == Pw || Pw > ww.length) && (Pw = ww.length);
      for (var Uw = 0, Fw = new Array(Pw); Uw < Pw; Uw++) Fw[Uw] = ww[Uw];
      return Fw
    }

    function pP(ww, Pw) {
      var Uw = Object.keys(ww);
      if (Object.getOwnPropertySymbols) {
        var Fw = Object.getOwnPropertySymbols(ww);
        Pw && (Fw = Fw.filter((function(Pw) {
          return Object.getOwnPropertyDescriptor(ww, Pw).enumerable
        }))), Uw.push.apply(Uw, Fw)
      }
      return Uw
    }

    function oP(ww) {
      for (var Pw = 1; Pw < arguments.length; Pw++) {
        var Uw = null != arguments[Pw] ? arguments[Pw] : {};
        Pw % 2 ? pP(Object(Uw), !0).forEach((function(Pw) {
          LP(ww, Pw, Uw[Pw])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ww, Object.getOwnPropertyDescriptors(Uw)) : pP(Object(Uw)).forEach((function(Pw) {
          Object.defineProperty(ww, Pw, Object.getOwnPropertyDescriptor(Uw, Pw))
        }))
      }
      return ww
    }

    function LP(ww, Pw, Uw) {
      return Pw in ww ? Object.defineProperty(ww, Pw, {
        value: Uw,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ww[Pw] = Uw, ww
    }

    function KP(ww, Pw) {
      if (null == ww) return {};
      var Uw, Fw, Dw = function(ww, Pw) {
        if (null == ww) return {};
        var Uw, Fw, Dw = {},
          uw = Object.keys(ww);
        for (Fw = 0; Fw < uw.length; Fw++) Uw = uw[Fw], Pw.indexOf(Uw) >= 0 || (Dw[Uw] = ww[Uw]);
        return Dw
      }(ww, Pw);
      if (Object.getOwnPropertySymbols) {
        var uw = Object.getOwnPropertySymbols(ww);
        for (Fw = 0; Fw < uw.length; Fw++) Uw = uw[Fw], Pw.indexOf(Uw) >= 0 || Object.prototype.propertyIsEnumerable.call(ww, Uw) && (Dw[Uw] = ww[Uw])
      }
      return Dw
    }
    var tP = (0, Fw.forwardRef)((function(ww, Pw) {
      var Uw = ww.children,
        Dw = hP(KP(ww, bw)),
        uw = Dw.open,
        jw = KP(Dw, wP);
      return (0, Fw.useImperativeHandle)(Pw, (function() {
        return {
          open: uw
        }
      }), [uw]), Fw.createElement(Fw.Fragment, null, Uw(oP(oP({}, jw), {}, {
        open: uw
      })))
    }));
    tP.displayName = "Dropzone";
    var eP = {
      disabled: !1,
      getFilesFromEvent: function(ww) {
        return jw(this, void 0, void 0, (function() {
          return pw(this, (function(Pw) {
            return Qw(ww) && Qw(ww.dataTransfer) ? [2, Zw(ww.dataTransfer, ww.type)] : function(ww) {
              return Qw(ww) && Qw(ww.target)
            }(ww) ? [2, hw(ww)] : Array.isArray(ww) && ww.every((function(ww) {
              return "getFile" in ww && "function" === typeof ww.getFile
            })) ? [2, Ew(ww)] : [2, []]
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
    tP.defaultProps = eP, tP.propTypes = {
      children: uw().func,
      accept: uw().objectOf(uw().arrayOf(uw().string)),
      multiple: uw().bool,
      preventDropOnDocument: uw().bool,
      noClick: uw().bool,
      noKeyboard: uw().bool,
      noDrag: uw().bool,
      noDragEventsBubbling: uw().bool,
      minSize: uw().number,
      maxSize: uw().number,
      maxFiles: uw().number,
      disabled: uw().bool,
      getFilesFromEvent: uw().func,
      onFileDialogCancel: uw().func,
      onFileDialogOpen: uw().func,
      useFsAccessApi: uw().bool,
      autoFocus: uw().bool,
      onDragEnter: uw().func,
      onDragLeave: uw().func,
      onDragOver: uw().func,
      onDrop: uw().func,
      onDropAccepted: uw().func,
      onDropRejected: uw().func,
      onError: uw().func,
      validator: uw().func
    };
    var QP = {
      pY: !1,
      isFileDialogActive: !1,
      isDragActive: !1,
      isDragAccept: !1,
      isDragReject: !1,
      acceptedFiles: [],
      fileRejections: []
    };

    function hP() {
      var ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        Pw = oP(oP({}, eP), ww),
        Uw = Pw.accept,
        Dw = Pw.disabled,
        uw = Pw.getFilesFromEvent,
        jw = Pw.maxSize,
        pw = Pw.minSize,
        ow = Pw.multiple,
        Lw = Pw.maxFiles,
        Kw = Pw.onDragEnter,
        tw = Pw.onDragLeave,
        ew = Pw.onDragOver,
        Qw = Pw.onDrop,
        hw = Pw.onDropAccepted,
        Ew = Pw.onDropRejected,
        Zw = Pw.onFileDialogCancel,
        gw = Pw.onFileDialogOpen,
        Ww = Pw.useFsAccessApi,
        nw = Pw.autoFocus,
        sw = Pw.preventDropOnDocument,
        aw = Pw.noClick,
        Aw = Pw.noKeyboard,
        lw = Pw.noDrag,
        dw = Pw.noDragEventsBubbling,
        Hw = Pw.onError,
        Mw = Pw.validator,
        zw = (0, Fw.useMemo)((function() {
          return function(ww) {
            if (Tw(ww)) return Object.entries(ww).reduce((function(ww, Pw) {
              var Uw = Bw(Pw, 2),
                Fw = Uw[0],
                Dw = Uw[1];
              return [].concat(qw(ww), [Fw], qw(Dw))
            }), []).filter((function(ww) {
              return Xw(ww) || Nw(ww)
            })).join(",")
          }(Uw)
        }), [Uw]),
        Yw = (0, Fw.useMemo)((function() {
          return function(ww) {
            return Tw(ww) ? [{
              description: "Files",
              accept: Object.entries(ww).filter((function(ww) {
                var Pw = Bw(ww, 2),
                  Uw = Pw[0],
                  Fw = Pw[1],
                  Dw = !0;
                return Xw(Uw) || (console.warn('Skipped "'.concat(Uw, '" because it is not a valid MIME type. Check https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types/Common_types for a list of valid MIME types.')), Dw = !1), Array.isArray(Fw) && Fw.every(Nw) || (console.warn('Skipped "'.concat(Uw, '" because an invalid file extension was provided.')), Dw = !1), Dw
              })).reduce((function(ww, Pw) {
                var Uw = Bw(Pw, 2),
                  Fw = Uw[0],
                  Dw = Uw[1];
                return mw(mw({}, ww), {}, fw({}, Fw, Dw))
              }), {})
            }] : ww
          }(Uw)
        }), [Uw]),
        Sw = (0, Fw.useMemo)((function() {
          return "function" === typeof gw ? gw : ZP
        }), [gw]),
        iw = (0, Fw.useMemo)((function() {
          return "function" === typeof Zw ? Zw : ZP
        }), [Zw]),
        kw = (0, Fw.useRef)(null),
        xw = (0, Fw.useRef)(null),
        Gw = DP((0, Fw.useReducer)(EP, QP), 2),
        vw = Gw[0],
        Cw = Gw[1],
        bw = vw.pY,
        wP = vw.isFileDialogActive,
        uP = (0, Fw.useRef)("undefined" !== typeof window && window.isSecureContext && Ww && "showOpenFilePicker" in window),
        jP = function() {
          !uP.current && wP && setTimeout((function() {
            xw.current && (xw.current.files.length || (Cw({
              type: "closeDialog"
            }), iw()))
          }), 300)
        };
      (0, Fw.useEffect)((function() {
        return window.addEventListener("focus", jP, !1),
          function() {
            window.removeEventListener("focus", jP, !1)
          }
      }), [xw, wP, iw, uP]);
      var pP = (0, Fw.useRef)([]),
        tP = function(ww) {
          kw.current && kw.current.contains(ww.target) || (ww.preventDefault(), pP.current = [])
        };
      (0, Fw.useEffect)((function() {
        return sw && (document.addEventListener("dragover", rw, !1), document.addEventListener("drop", tP, !1)),
          function() {
            sw && (document.removeEventListener("dragover", rw), document.removeEventListener("drop", tP))
          }
      }), [kw, sw]), (0, Fw.useEffect)((function() {
        return !Dw && nw && kw.current && kw.current.focus(),
          function() {}
      }), [kw, nw, Dw]);
      var hP = (0, Fw.useCallback)((function(ww) {
          Hw ? Hw(ww) : console.error(ww)
        }), [Hw]),
        gP = (0, Fw.useCallback)((function(ww) {
          ww.preventDefault(), ww.persist(), BP(ww), pP.current = [].concat(FP(pP.current), [ww.target]), Vw(ww) && Promise.resolve(uw(ww)).then((function(Pw) {
            if (!Jw(ww) || dw) {
              var Uw = Pw.length,
                Fw = Uw > 0 && function(ww) {
                  var Pw = ww.files,
                    Uw = ww.accept,
                    Fw = ww.minSize,
                    Dw = ww.maxSize,
                    uw = ww.multiple,
                    jw = ww.maxFiles,
                    pw = ww.validator;
                  return !(!uw && Pw.length > 1 || uw && jw >= 1 && Pw.length > jw) && Pw.every((function(ww) {
                    var Pw = Bw(Rw(ww, Uw), 1)[0],
                      uw = Bw(Ow(ww, Fw, Dw), 1)[0],
                      jw = pw ? pw(ww) : null;
                    return Pw && uw && !jw
                  }))
                }({
                  files: Pw,
                  accept: zw,
                  minSize: pw,
                  maxSize: jw,
                  multiple: ow,
                  maxFiles: Lw,
                  validator: Mw
                });
              Cw({
                isDragAccept: Fw,
                isDragReject: Uw > 0 && !Fw,
                isDragActive: !0,
                type: "setDraggedFiles"
              }), Kw && Kw(ww)
            }
          })).catch((function(ww) {
            return hP(ww)
          }))
        }), [uw, Kw, hP, dw, zw, pw, jw, ow, Lw, Mw]),
        WP = (0, Fw.useCallback)((function(ww) {
          ww.preventDefault(), ww.persist(), BP(ww);
          var Pw = Vw(ww);
          if (Pw && ww.dataTransfer) try {
            ww.dataTransfer.dropEffect = "copy"
          } catch (Uw) {}
          return Pw && ew && ew(ww), !1
        }), [ew, dw]),
        nP = (0, Fw.useCallback)((function(ww) {
          ww.preventDefault(), ww.persist(), BP(ww);
          var Pw = pP.current.filter((function(ww) {
              return kw.current && kw.current.contains(ww)
            })),
            Uw = Pw.indexOf(ww.target); - 1 !== Uw && Pw.splice(Uw, 1), pP.current = Pw, Pw.length > 0 || (Cw({
            type: "setDraggedFiles",
            isDragActive: !1,
            isDragAccept: !1,
            isDragReject: !1
          }), Vw(ww) && tw && tw(ww))
        }), [kw, tw, dw]),
        sP = (0, Fw.useCallback)((function(ww, Pw) {
          var Uw = [],
            Fw = [];
          ww.forEach((function(ww) {
            var Pw = DP(Rw(ww, zw), 2),
              Dw = Pw[0],
              uw = Pw[1],
              ow = DP(Ow(ww, pw, jw), 2),
              Lw = ow[0],
              Kw = ow[1],
              tw = Mw ? Mw(ww) : null;
            if (Dw && Lw && !tw) Uw.push(ww);
            else {
              var ew = [uw, Kw];
              tw && (ew = ew.concat(tw)), Fw.push({
                file: ww,
                errors: ew.filter((function(ww) {
                  return ww
                }))
              })
            }
          })), (!ow && Uw.length > 1 || ow && Lw >= 1 && Uw.length > Lw) && (Uw.forEach((function(ww) {
            Fw.push({
              file: ww,
              errors: [yw]
            })
          })), Uw.splice(0)), Cw({
            acceptedFiles: Uw,
            fileRejections: Fw,
            type: "setFiles"
          }), Qw && Qw(Uw, Fw, Pw), Fw.length > 0 && Ew && Ew(Fw, Pw), Uw.length > 0 && hw && hw(Uw, Pw)
        }), [Cw, ow, zw, pw, jw, Lw, Qw, hw, Ew, Mw]),
        aP = (0, Fw.useCallback)((function(ww) {
          ww.preventDefault(), ww.persist(), BP(ww), pP.current = [], Vw(ww) && Promise.resolve(uw(ww)).then((function(Pw) {
            Jw(ww) && !dw || sP(Pw, ww)
          })).catch((function(ww) {
            return hP(ww)
          })), Cw({
            type: "reset"
          })
        }), [uw, sP, hP, dw]),
        AP = (0, Fw.useCallback)((function() {
          if (uP.current) {
            Cw({
              type: "openDialog"
            }), Sw();
            var ww = {
              multiple: ow,
              types: Yw
            };
            window.showOpenFilePicker(ww).then((function(ww) {
              return uw(ww)
            })).then((function(ww) {
              sP(ww, null), Cw({
                type: "closeDialog"
              })
            })).catch((function(ww) {
              var Pw;
              (Pw = ww) instanceof DOMException && ("AbortError" === Pw.name || Pw.code === Pw.ABORT_ERR) ? (iw(ww), Cw({
                type: "closeDialog"
              })) : ! function(ww) {
                return ww instanceof DOMException && ("SecurityError" === ww.name || ww.code === ww.SECURITY_ERR)
              }(ww) ? hP(ww) : (uP.current = !1, xw.current ? (xw.current.value = null, xw.current.click()) : hP(new Error("Cannot open the file picker because the https://developer.mozilla.org/en-US/docs/Web/API/File_System_Access_API is not supported and no <input> was provided.")))
            }))
          } else xw.current && (Cw({
            type: "openDialog"
          }), Sw(), xw.current.value = null, xw.current.click())
        }), [Cw, Sw, iw, Ww, sP, hP, Yw, ow]),
        lP = (0, Fw.useCallback)((function(ww) {
          kw.current && kw.current.isEqualNode(ww.target) && (" " !== ww.key && "Enter" !== ww.key && 32 !== ww.keyCode && 13 !== ww.keyCode || (ww.preventDefault(), AP()))
        }), [kw, AP]),
        dP = (0, Fw.useCallback)((function() {
          Cw({
            type: "focus"
          })
        }), []),
        HP = (0, Fw.useCallback)((function() {
          Cw({
            type: "blur"
          })
        }), []),
        qP = (0, Fw.useCallback)((function() {
          aw || (! function() {
            var ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window.navigator.userAgent;
            return function(ww) {
              return -1 !== ww.indexOf("MSIE") || -1 !== ww.indexOf("Trident/")
            }(ww) || function(ww) {
              return -1 !== ww.indexOf("Edge/")
            }(ww)
          }() ? AP() : setTimeout(AP, 0))
        }), [aw, AP]),
        MP = function(ww) {
          return Dw ? null : ww
        },
        mP = function(ww) {
          return Aw ? null : MP(ww)
        },
        fP = function(ww) {
          return lw ? null : MP(ww)
        },
        BP = function(ww) {
          dw && ww.stopPropagation()
        },
        zP = (0, Fw.useMemo)((function() {
          return function() {
            var ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
              Pw = ww.refKey,
              Uw = void 0 === Pw ? "ref" : Pw,
              Fw = ww.role,
              uw = ww.onKeyDown,
              jw = ww.onFocus,
              pw = ww.onBlur,
              ow = ww.onClick,
              Lw = ww.onDragEnter,
              Kw = ww.onDragOver,
              tw = ww.onDragLeave,
              ew = ww.onDrop,
              Qw = KP(ww, PP);
            return oP(oP(LP({
              onKeyDown: mP(Iw(uw, lP)),
              onFocus: mP(Iw(jw, dP)),
              onBlur: mP(Iw(pw, HP)),
              onClick: MP(Iw(ow, qP)),
              onDragEnter: fP(Iw(Lw, gP)),
              onDragOver: fP(Iw(Kw, WP)),
              onDragLeave: fP(Iw(tw, nP)),
              onDrop: fP(Iw(ew, aP)),
              role: "string" === typeof Fw && "" !== Fw ? Fw : "presentation"
            }, Uw, kw), Dw || Aw ? {} : {
              tabIndex: 0
            }), Qw)
          }
        }), [kw, lP, dP, HP, qP, gP, WP, nP, aP, Aw, lw, Dw]),
        YP = (0, Fw.useCallback)((function(ww) {
          ww.stopPropagation()
        }), []),
        SP = (0, Fw.useMemo)((function() {
          return function() {
            var ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
              Pw = ww.refKey,
              Uw = void 0 === Pw ? "ref" : Pw,
              Fw = ww.onChange,
              Dw = ww.onClick,
              uw = KP(ww, UP);
            return oP(oP({}, LP({
              accept: zw,
              multiple: ow,
              type: "file",
              style: {
                display: "none"
              },
              onChange: MP(Iw(Fw, aP)),
              onClick: MP(Iw(Dw, YP)),
              tabIndex: -1
            }, Uw, xw)), uw)
          }
        }), [xw, Uw, ow, aP, Dw]);
      return oP(oP({}, vw), {}, {
        pY: bw && !Dw,
        getRootProps: zP,
        getInputProps: SP,
        rootRef: kw,
        inputRef: xw,
        open: MP(AP)
      })
    }

    function EP(ww, Pw) {
      switch (Pw.type) {
        case "focus":
          return oP(oP({}, ww), {}, {
            pY: !0
          });
        case "blur":
          return oP(oP({}, ww), {}, {
            pY: !1
          });
        case "openDialog":
          return oP(oP({}, QP), {}, {
            isFileDialogActive: !0
          });
        case "closeDialog":
          return oP(oP({}, ww), {}, {
            isFileDialogActive: !1
          });
        case "setDraggedFiles":
          return oP(oP({}, ww), {}, {
            isDragActive: Pw.isDragActive,
            isDragAccept: Pw.isDragAccept,
            isDragReject: Pw.isDragReject
          });
        case "setFiles":
          return oP(oP({}, ww), {}, {
            acceptedFiles: Pw.acceptedFiles,
            fileRejections: Pw.fileRejections
          });
        case "reset":
          return oP({}, QP);
        default:
          return ww
      }
    }

    function ZP() {}
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);