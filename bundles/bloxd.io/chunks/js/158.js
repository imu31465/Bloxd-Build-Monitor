export const id = 158;
export const ids = [158];
export const modules = {
  8016: (kk, Rk) => {
    Rk.d = function(kk, Rk) {
      if (kk && Rk) {
        var jk = Array.isArray(Rk) ? Rk : Rk.split(","),
          rk = kk.name || "",
          Yk = (kk.type || "").toLowerCase(),
          Qk = Yk.replace(/\/.*$/, "");
        return jk.some((function(kk) {
          var Rk = kk.trim().toLowerCase();
          return "." === Rk.charAt(0) ? rk.toLowerCase().endsWith(Rk) : Rk.endsWith("/*") ? Qk === Rk.replace(/\/.*$/, "") : Yk === Rk
        }))
      }
      return !0
    }
  },
  7986: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => GR
    });
    var rk = jk(76),
      Yk = jk(7994),
      Qk = jk.n(Yk);

    function wk(kk, Rk, jk, rk) {
      return new(jk || (jk = Promise))((function(Yk, Qk) {
        function wk(kk) {
          try {
            ck(rk.next(kk))
          } catch (Rk) {
            Qk(Rk)
          }
        }

        function Tk(kk) {
          try {
            ck(rk.throw(kk))
          } catch (Rk) {
            Qk(Rk)
          }
        }

        function ck(kk) {
          var Rk;
          kk.done ? Yk(kk.value) : (Rk = kk.value, Rk instanceof jk ? Rk : new jk((function(kk) {
            kk(Rk)
          }))).then(wk, Tk)
        }
        ck((rk = rk.apply(kk, Rk || [])).next())
      }))
    }

    function Tk(kk, Rk) {
      var jk, rk, Yk, Qk, wk = {
        label: 0,
        sent: function() {
          if (1 & Yk[0]) throw Yk[1];
          return Yk[1]
        },
        trys: [],
        ops: []
      };
      return Qk = {
        next: Tk(0),
        throw: Tk(1),
        return: Tk(2)
      }, "function" === typeof Symbol && (Qk[Symbol.iterator] = function() {
        return this
      }), Qk;

      function Tk(Tk) {
        return function(ck) {
          return function(Tk) {
            if (jk) throw new TypeError("Generator is already executing.");
            for (; Qk && (Qk = 0, Tk[0] && (wk = 0)), wk;) try {
              if (jk = 1, rk && (Yk = 2 & Tk[0] ? rk.return : Tk[0] ? rk.throw || ((Yk = rk.return) && Yk.call(rk), 0) : rk.next) && !(Yk = Yk.call(rk, Tk[1])).done) return Yk;
              switch (rk = 0, Yk && (Tk = [2 & Tk[0], Yk.value]), Tk[0]) {
                case 0:
                case 1:
                  Yk = Tk;
                  break;
                case 4:
                  return wk.label++, {
                    value: Tk[1],
                    done: !1
                  };
                case 5:
                  wk.label++, rk = Tk[1], Tk = [0];
                  continue;
                case 7:
                  Tk = wk.ops.pop(), wk.trys.pop();
                  continue;
                default:
                  if (!(Yk = (Yk = wk.trys).length > 0 && Yk[Yk.length - 1]) && (6 === Tk[0] || 2 === Tk[0])) {
                    wk = 0;
                    continue
                  }
                  if (3 === Tk[0] && (!Yk || Tk[1] > Yk[0] && Tk[1] < Yk[3])) {
                    wk.label = Tk[1];
                    break
                  }
                  if (6 === Tk[0] && wk.label < Yk[1]) {
                    wk.label = Yk[1], Yk = Tk;
                    break
                  }
                  if (Yk && wk.label < Yk[2]) {
                    wk.label = Yk[2], wk.ops.push(Tk);
                    break
                  }
                  Yk[2] && wk.ops.pop(), wk.trys.pop();
                  continue
              }
              Tk = Rk.call(kk, wk)
            } catch (ck) {
              Tk = [6, ck], rk = 0
            } finally {
              jk = Yk = 0
            }
            if (5 & Tk[0]) throw Tk[1];
            return {
              value: Tk[0] ? Tk[1] : void 0,
              done: !0
            }
          }([Tk, ck])
        }
      }
    }
    Object.create;

    function ck(kk, Rk) {
      var jk = "function" === typeof Symbol && kk[Symbol.iterator];
      if (!jk) return kk;
      var rk, Yk, Qk = jk.call(kk),
        wk = [];
      try {
        for (;
          (void 0 === Rk || Rk-- > 0) && !(rk = Qk.next()).done;) wk.push(rk.value)
      } catch (Tk) {
        Yk = {
          error: Tk
        }
      } finally {
        try {
          rk && !rk.done && (jk = Qk.return) && jk.call(Qk)
        } finally {
          if (Yk) throw Yk.error
        }
      }
      return wk
    }

    function yk(kk, Rk, jk) {
      if (jk || 2 === arguments.length)
        for (var rk, Yk = 0, Qk = Rk.length; Yk < Qk; Yk++) !rk && Yk in Rk || (rk || (rk = Array.prototype.slice.call(Rk, 0, Yk)), rk[Yk] = Rk[Yk]);
      return kk.concat(rk || Array.prototype.slice.call(Rk))
    }
    Object.create;
    "function" === typeof SuppressedError && SuppressedError;
    var Uk = new Map([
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
      ["TT", "application/vnd.ms-outlook"]
    ]);

    function Ak(kk, Rk) {
      var jk = function(kk) {
        var Rk = kk.name;
        if (Rk && -1 !== Rk.lastIndexOf(".") && !kk.type) {
          var jk = Rk.split(".").pop().toLowerCase(),
            rk = Uk.get(jk);
          rk && Object.defineProperty(kk, "type", {
            value: rk,
            writable: !1,
            configurable: !1,
            enumerable: !0
          })
        }
        return kk
      }(kk);
      if ("string" !== typeof jk.path) {
        var rk = kk.webkitRelativePath;
        Object.defineProperty(jk, "path", {
          value: "string" === typeof Rk ? Rk : "string" === typeof rk && rk.length > 0 ? rk : kk.name,
          writable: !1,
          configurable: !1,
          enumerable: !0
        })
      }
      return jk
    }
    var Ck = [".DS_Store", "Thumbs.db"];

    function Ek(kk) {
      return "object" === typeof kk && null !== kk
    }

    function Gk(kk) {
      return Bk(kk.target.files).map((function(kk) {
        return Ak(kk)
      }))
    }

    function Lk(kk) {
      return wk(this, void 0, void 0, (function() {
        return Tk(this, (function(Rk) {
          switch (Rk.label) {
            case 0:
              return [4, Promise.all(kk.map((function(kk) {
                return kk.getFile()
              })))];
            case 1:
              return [2, Rk.sent().map((function(kk) {
                return Ak(kk)
              }))]
          }
        }))
      }))
    }

    function Dk(kk, Rk) {
      return wk(this, void 0, void 0, (function() {
        var jk;
        return Tk(this, (function(rk) {
          switch (rk.label) {
            case 0:
              return kk.items ? (jk = Bk(kk.items).filter((function(kk) {
                return "file" === kk.kind
              })), "drop" !== Rk ? [2, jk] : [4, Promise.all(jk.map(Ik))]) : [3, 2];
            case 1:
              return [2, bk(dk(rk.sent()))];
            case 2:
              return [2, bk(Bk(kk.files).map((function(kk) {
                return Ak(kk)
              })))]
          }
        }))
      }))
    }

    function bk(kk) {
      return kk.filter((function(kk) {
        return -1 === Ck.indexOf(kk.name)
      }))
    }

    function Bk(kk) {
      if (null === kk) return [];
      for (var Rk = [], jk = 0; jk < kk.length; jk++) {
        var rk = kk[jk];
        Rk.push(rk)
      }
      return Rk
    }

    function Ik(kk) {
      if ("function" !== typeof kk.webkitGetAsEntry) return lk(kk);
      var Rk = kk.webkitGetAsEntry();
      return Rk && Rk.isDirectory ? qk(Rk) : lk(kk)
    }

    function dk(kk) {
      return kk.reduce((function(kk, Rk) {
        return yk(yk([], ck(kk), !1), ck(Array.isArray(Rk) ? dk(Rk) : [Rk]), !1)
      }), [])
    }

    function lk(kk) {
      var Rk = kk.getAsFile();
      if (!Rk) return Promise.reject("".concat(kk, " is not a File"));
      var jk = Ak(Rk);
      return Promise.resolve(jk)
    }

    function Sk(kk) {
      return wk(this, void 0, void 0, (function() {
        return Tk(this, (function(Rk) {
          return [2, kk.isDirectory ? qk(kk) : nk(kk)]
        }))
      }))
    }

    function qk(kk) {
      var Rk = kk.createReader();
      return new Promise((function(kk, jk) {
        var rk = [];
        ! function Yk() {
          var Qk = this;
          Rk.readEntries((function(Rk) {
            return wk(Qk, void 0, void 0, (function() {
              var Qk, wk, ck;
              return Tk(this, (function(Tk) {
                switch (Tk.label) {
                  case 0:
                    if (Rk.length) return [3, 5];
                    Tk.label = 1;
                  case 1:
                    return Tk.trys.push([1, 3, , 4]), [4, Promise.all(rk)];
                  case 2:
                    return Qk = Tk.sent(), kk(Qk), [3, 4];
                  case 3:
                    return wk = Tk.sent(), jk(wk), [3, 4];
                  case 4:
                    return [3, 6];
                  case 5:
                    ck = Promise.all(Rk.map(Sk)), rk.push(ck), Yk(), Tk.label = 6;
                  case 6:
                    return [2]
                }
              }))
            }))
          }), (function(kk) {
            jk(kk)
          }))
        }()
      }))
    }

    function nk(kk) {
      return wk(this, void 0, void 0, (function() {
        return Tk(this, (function(Rk) {
          return [2, new Promise((function(Rk, jk) {
            kk.file((function(jk) {
              var rk = Ak(jk, kk.fullPath);
              Rk(rk)
            }), (function(kk) {
              jk(kk)
            }))
          }))]
        }))
      }))
    }
    var Kk = jk(8016);

    function ak(kk) {
      return function(kk) {
        if (Array.isArray(kk)) return tk(kk)
      }(kk) || function(kk) {
        if ("undefined" !== typeof Symbol && null != kk[Symbol.iterator] || null != kk["@@iterator"]) return Array.from(kk)
      }(kk) || Zk(kk) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function pk(kk, Rk) {
      var jk = Object.keys(kk);
      if (Object.getOwnPropertySymbols) {
        var rk = Object.getOwnPropertySymbols(kk);
        Rk && (rk = rk.filter((function(Rk) {
          return Object.getOwnPropertyDescriptor(kk, Rk).enumerable
        }))), jk.push.apply(jk, rk)
      }
      return jk
    }

    function zk(kk) {
      for (var Rk = 1; Rk < arguments.length; Rk++) {
        var jk = null != arguments[Rk] ? arguments[Rk] : {};
        Rk % 2 ? pk(Object(jk), !0).forEach((function(Rk) {
          Fk(kk, Rk, jk[Rk])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(kk, Object.getOwnPropertyDescriptors(jk)) : pk(Object(jk)).forEach((function(Rk) {
          Object.defineProperty(kk, Rk, Object.getOwnPropertyDescriptor(jk, Rk))
        }))
      }
      return kk
    }

    function Fk(kk, Rk, jk) {
      return Rk in kk ? Object.defineProperty(kk, Rk, {
        value: jk,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : kk[Rk] = jk, kk
    }

    function Hk(kk, Rk) {
      return function(kk) {
        if (Array.isArray(kk)) return kk
      }(kk) || function(kk, Rk) {
        var jk = null == kk ? null : "undefined" !== typeof Symbol && kk[Symbol.iterator] || kk["@@iterator"];
        if (null == jk) return;
        var rk, Yk, Qk = [],
          wk = !0,
          Tk = !1;
        try {
          for (jk = jk.call(kk); !(wk = (rk = jk.next()).done) && (Qk.push(rk.value), !Rk || Qk.length !== Rk); wk = !0);
        } catch (ck) {
          Tk = !0, Yk = ck
        } finally {
          try {
            wk || null == jk.return || jk.return()
          } finally {
            if (Tk) throw Yk
          }
        }
        return Qk
      }(kk, Rk) || Zk(kk, Rk) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Zk(kk, Rk) {
      if (kk) {
        if ("string" === typeof kk) return tk(kk, Rk);
        var jk = Object.prototype.toString.call(kk).slice(8, -1);
        return "Object" === jk && kk.constructor && (jk = kk.constructor.name), "Map" === jk || "Set" === jk ? Array.from(kk) : "Arguments" === jk || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(jk) ? tk(kk, Rk) : void 0
      }
    }

    function tk(kk, Rk) {
      (null == Rk || Rk > kk.length) && (Rk = kk.length);
      for (var jk = 0, rk = new Array(Rk); jk < Rk; jk++) rk[jk] = kk[jk];
      return rk
    }
    var Xk = "file-invalid-type",
      xk = "file-too-large",
      Jk = "file-too-small",
      Nk = "too-many-files",
      vk = function(kk) {
        kk = Array.isArray(kk) && 1 === kk.length ? kk[0] : kk;
        var Rk = Array.isArray(kk) ? "one of ".concat(kk.join(", ")) : kk;
        return {
          code: Xk,
          message: "File type must be ".concat(Rk)
        }
      },
      fk = function(kk) {
        return {
          code: xk,
          message: "File is larger than ".concat(kk, " ").concat(1 === kk ? "byte" : "bytes")
        }
      },
      ik = function(kk) {
        return {
          code: Jk,
          message: "File is smaller than ".concat(kk, " ").concat(1 === kk ? "byte" : "bytes")
        }
      },
      Vk = {
        code: Nk,
        message: "Too many files"
      };

    function sk(kk, Rk) {
      var jk = "application/x-moz-file" === kk.type || (0, Kk.d)(kk, Rk);
      return [jk, jk ? null : vk(Rk)]
    }

    function uk(kk, Rk, jk) {
      if (Pk(kk.size))
        if (Pk(Rk) && Pk(jk)) {
          if (kk.size > jk) return [!1, fk(jk)];
          if (kk.size < Rk) return [!1, ik(Rk)]
        } else {
          if (Pk(Rk) && kk.size < Rk) return [!1, ik(Rk)];
          if (Pk(jk) && kk.size > jk) return [!1, fk(jk)]
        } return [!0, null]
    }

    function Pk(kk) {
      return void 0 !== kk && null !== kk
    }

    function mk(kk) {
      return "function" === typeof kk.isPropagationStopped ? kk.isPropagationStopped() : "undefined" !== typeof kk.cancelBubble && kk.cancelBubble
    }

    function hk(kk) {
      return kk.dataTransfer ? Array.prototype.some.call(kk.dataTransfer.types, (function(kk) {
        return "Files" === kk || "application/x-moz-file" === kk
      })) : !!kk.target && !!kk.target.files
    }

    function gk(kk) {
      kk.preventDefault()
    }

    function ek() {
      for (var kk = arguments.length, Rk = new Array(kk), jk = 0; jk < kk; jk++) Rk[jk] = arguments[jk];
      return function(kk) {
        for (var jk = arguments.length, rk = new Array(jk > 1 ? jk - 1 : 0), Yk = 1; Yk < jk; Yk++) rk[Yk - 1] = arguments[Yk];
        return Rk.some((function(Rk) {
          return !mk(kk) && Rk && Rk.apply(void 0, [kk].concat(rk)), mk(kk)
        }))
      }
    }

    function Wk(kk) {
      return "audio/*" === kk || "video/*" === kk || "image/*" === kk || "text/*" === kk || /\w+\/[-+.\w]+/g.test(kk)
    }

    function Ok(kk) {
      return /^.*\.[\w]+$/.test(kk)
    }
    var Mk = ["children"],
      kR = ["open"],
      RR = ["refKey", "role", "onKeyDown", "onFocus", "onBlur", "onClick", "onDragEnter", "onDragOver", "onDragLeave", "onDrop"],
      jR = ["refKey", "onChange", "onClick"];

    function rR(kk) {
      return function(kk) {
        if (Array.isArray(kk)) return wR(kk)
      }(kk) || function(kk) {
        if ("undefined" !== typeof Symbol && null != kk[Symbol.iterator] || null != kk["@@iterator"]) return Array.from(kk)
      }(kk) || QR(kk) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function YR(kk, Rk) {
      return function(kk) {
        if (Array.isArray(kk)) return kk
      }(kk) || function(kk, Rk) {
        var jk = null == kk ? null : "undefined" !== typeof Symbol && kk[Symbol.iterator] || kk["@@iterator"];
        if (null == jk) return;
        var rk, Yk, Qk = [],
          wk = !0,
          Tk = !1;
        try {
          for (jk = jk.call(kk); !(wk = (rk = jk.next()).done) && (Qk.push(rk.value), !Rk || Qk.length !== Rk); wk = !0);
        } catch (ck) {
          Tk = !0, Yk = ck
        } finally {
          try {
            wk || null == jk.return || jk.return()
          } finally {
            if (Tk) throw Yk
          }
        }
        return Qk
      }(kk, Rk) || QR(kk, Rk) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function QR(kk, Rk) {
      if (kk) {
        if ("string" === typeof kk) return wR(kk, Rk);
        var jk = Object.prototype.toString.call(kk).slice(8, -1);
        return "Object" === jk && kk.constructor && (jk = kk.constructor.name), "Map" === jk || "Set" === jk ? Array.from(kk) : "Arguments" === jk || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(jk) ? wR(kk, Rk) : void 0
      }
    }

    function wR(kk, Rk) {
      (null == Rk || Rk > kk.length) && (Rk = kk.length);
      for (var jk = 0, rk = new Array(Rk); jk < Rk; jk++) rk[jk] = kk[jk];
      return rk
    }

    function TR(kk, Rk) {
      var jk = Object.keys(kk);
      if (Object.getOwnPropertySymbols) {
        var rk = Object.getOwnPropertySymbols(kk);
        Rk && (rk = rk.filter((function(Rk) {
          return Object.getOwnPropertyDescriptor(kk, Rk).enumerable
        }))), jk.push.apply(jk, rk)
      }
      return jk
    }

    function cR(kk) {
      for (var Rk = 1; Rk < arguments.length; Rk++) {
        var jk = null != arguments[Rk] ? arguments[Rk] : {};
        Rk % 2 ? TR(Object(jk), !0).forEach((function(Rk) {
          yR(kk, Rk, jk[Rk])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(kk, Object.getOwnPropertyDescriptors(jk)) : TR(Object(jk)).forEach((function(Rk) {
          Object.defineProperty(kk, Rk, Object.getOwnPropertyDescriptor(jk, Rk))
        }))
      }
      return kk
    }

    function yR(kk, Rk, jk) {
      return Rk in kk ? Object.defineProperty(kk, Rk, {
        value: jk,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : kk[Rk] = jk, kk
    }

    function UR(kk, Rk) {
      if (null == kk) return {};
      var jk, rk, Yk = function(kk, Rk) {
        if (null == kk) return {};
        var jk, rk, Yk = {},
          Qk = Object.keys(kk);
        for (rk = 0; rk < Qk.length; rk++) jk = Qk[rk], Rk.indexOf(jk) >= 0 || (Yk[jk] = kk[jk]);
        return Yk
      }(kk, Rk);
      if (Object.getOwnPropertySymbols) {
        var Qk = Object.getOwnPropertySymbols(kk);
        for (rk = 0; rk < Qk.length; rk++) jk = Qk[rk], Rk.indexOf(jk) >= 0 || Object.prototype.propertyIsEnumerable.call(kk, jk) && (Yk[jk] = kk[jk])
      }
      return Yk
    }
    var AR = (0, rk.forwardRef)((function(kk, Rk) {
      var jk = kk.children,
        Yk = GR(UR(kk, Mk)),
        Qk = Yk.open,
        wk = UR(Yk, kR);
      return (0, rk.useImperativeHandle)(Rk, (function() {
        return {
          open: Qk
        }
      }), [Qk]), rk.createElement(rk.Fragment, null, jk(cR(cR({}, wk), {}, {
        open: Qk
      })))
    }));
    AR.displayName = "Dropzone";
    var CR = {
      disabled: !1,
      getFilesFromEvent: function(kk) {
        return wk(this, void 0, void 0, (function() {
          return Tk(this, (function(Rk) {
            return Ek(kk) && Ek(kk.dataTransfer) ? [2, Dk(kk.dataTransfer, kk.type)] : function(kk) {
              return Ek(kk) && Ek(kk.target)
            }(kk) ? [2, Gk(kk)] : Array.isArray(kk) && kk.every((function(kk) {
              return "getFile" in kk && "function" === typeof kk.getFile
            })) ? [2, Lk(kk)] : [2, []]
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
    AR.defaultProps = CR, AR.propTypes = {
      children: Qk().func,
      accept: Qk().objectOf(Qk().arrayOf(Qk().string)),
      multiple: Qk().bool,
      preventDropOnDocument: Qk().bool,
      noClick: Qk().bool,
      noKeyboard: Qk().bool,
      noDrag: Qk().bool,
      noDragEventsBubbling: Qk().bool,
      minSize: Qk().number,
      maxSize: Qk().number,
      maxFiles: Qk().number,
      disabled: Qk().bool,
      getFilesFromEvent: Qk().func,
      onFileDialogCancel: Qk().func,
      onFileDialogOpen: Qk().func,
      useFsAccessApi: Qk().bool,
      autoFocus: Qk().bool,
      onDragEnter: Qk().func,
      onDragLeave: Qk().func,
      onDragOver: Qk().func,
      onDrop: Qk().func,
      onDropAccepted: Qk().func,
      onDropRejected: Qk().func,
      onError: Qk().func,
      validator: Qk().func
    };
    var ER = {
      dF: !1,
      isFileDialogActive: !1,
      isDragActive: !1,
      isDragAccept: !1,
      isDragReject: !1,
      acceptedFiles: [],
      fileRejections: []
    };

    function GR() {
      var kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        Rk = cR(cR({}, CR), kk),
        jk = Rk.accept,
        Yk = Rk.disabled,
        Qk = Rk.getFilesFromEvent,
        wk = Rk.maxSize,
        Tk = Rk.minSize,
        ck = Rk.multiple,
        yk = Rk.maxFiles,
        Uk = Rk.onDragEnter,
        Ak = Rk.onDragLeave,
        Ck = Rk.onDragOver,
        Ek = Rk.onDrop,
        Gk = Rk.onDropAccepted,
        Lk = Rk.onDropRejected,
        Dk = Rk.onFileDialogCancel,
        bk = Rk.onFileDialogOpen,
        Bk = Rk.useFsAccessApi,
        Ik = Rk.autoFocus,
        dk = Rk.preventDropOnDocument,
        lk = Rk.noClick,
        Sk = Rk.noKeyboard,
        qk = Rk.noDrag,
        nk = Rk.noDragEventsBubbling,
        Kk = Rk.onError,
        pk = Rk.validator,
        Zk = (0, rk.useMemo)((function() {
          return function(kk) {
            if (Pk(kk)) return Object.entries(kk).reduce((function(kk, Rk) {
              var jk = Hk(Rk, 2),
                rk = jk[0],
                Yk = jk[1];
              return [].concat(ak(kk), [rk], ak(Yk))
            }), []).filter((function(kk) {
              return Wk(kk) || Ok(kk)
            })).join(",")
          }(jk)
        }), [jk]),
        tk = (0, rk.useMemo)((function() {
          return function(kk) {
            return Pk(kk) ? [{
              description: "Files",
              accept: Object.entries(kk).filter((function(kk) {
                var Rk = Hk(kk, 2),
                  jk = Rk[0],
                  rk = Rk[1],
                  Yk = !0;
                return Wk(jk) || (console.warn('Skipped "'.concat(jk, '" because it is not a valid MIME type. Check https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types/Common_types for a list of valid MIME types.')), Yk = !1), Array.isArray(rk) && rk.every(Ok) || (console.warn('Skipped "'.concat(jk, '" because an invalid file extension was provided.')), Yk = !1), Yk
              })).reduce((function(kk, Rk) {
                var jk = Hk(Rk, 2),
                  rk = jk[0],
                  Yk = jk[1];
                return zk(zk({}, kk), {}, Fk({}, rk, Yk))
              }), {})
            }] : kk
          }(jk)
        }), [jk]),
        Xk = (0, rk.useMemo)((function() {
          return "function" === typeof bk ? bk : DR
        }), [bk]),
        xk = (0, rk.useMemo)((function() {
          return "function" === typeof Dk ? Dk : DR
        }), [Dk]),
        Jk = (0, rk.useRef)(null),
        Nk = (0, rk.useRef)(null),
        vk = YR((0, rk.useReducer)(LR, ER), 2),
        fk = vk[0],
        ik = vk[1],
        Mk = fk.dF,
        kR = fk.isFileDialogActive,
        QR = (0, rk.useRef)("undefined" !== typeof window && window.isSecureContext && Bk && "showOpenFilePicker" in window),
        wR = function() {
          !QR.current && kR && setTimeout((function() {
            Nk.current && (Nk.current.files.length || (ik({
              type: "closeDialog"
            }), xk()))
          }), 300)
        };
      (0, rk.useEffect)((function() {
        return window.addEventListener("focus", wR, !1),
          function() {
            window.removeEventListener("focus", wR, !1)
          }
      }), [Nk, kR, xk, QR]);
      var TR = (0, rk.useRef)([]),
        AR = function(kk) {
          Jk.current && Jk.current.contains(kk.target) || (kk.preventDefault(), TR.current = [])
        };
      (0, rk.useEffect)((function() {
        return dk && (document.addEventListener("dragover", gk, !1), document.addEventListener("drop", AR, !1)),
          function() {
            dk && (document.removeEventListener("dragover", gk), document.removeEventListener("drop", AR))
          }
      }), [Jk, dk]), (0, rk.useEffect)((function() {
        return !Yk && Ik && Jk.current && Jk.current.focus(),
          function() {}
      }), [Jk, Ik, Yk]);
      var GR = (0, rk.useCallback)((function(kk) {
          Kk ? Kk(kk) : console.error(kk)
        }), [Kk]),
        bR = (0, rk.useCallback)((function(kk) {
          kk.preventDefault(), kk.persist(), HR(kk), TR.current = [].concat(rR(TR.current), [kk.target]), hk(kk) && Promise.resolve(Qk(kk)).then((function(Rk) {
            if (!mk(kk) || nk) {
              var jk = Rk.length,
                rk = jk > 0 && function(kk) {
                  var Rk = kk.files,
                    jk = kk.accept,
                    rk = kk.minSize,
                    Yk = kk.maxSize,
                    Qk = kk.multiple,
                    wk = kk.maxFiles,
                    Tk = kk.validator;
                  return !(!Qk && Rk.length > 1 || Qk && wk >= 1 && Rk.length > wk) && Rk.every((function(kk) {
                    var Rk = Hk(sk(kk, jk), 1)[0],
                      Qk = Hk(uk(kk, rk, Yk), 1)[0],
                      wk = Tk ? Tk(kk) : null;
                    return Rk && Qk && !wk
                  }))
                }({
                  files: Rk,
                  accept: Zk,
                  minSize: Tk,
                  maxSize: wk,
                  multiple: ck,
                  maxFiles: yk,
                  validator: pk
                });
              ik({
                isDragAccept: rk,
                isDragReject: jk > 0 && !rk,
                isDragActive: !0,
                type: "setDraggedFiles"
              }), Uk && Uk(kk)
            }
          })).catch((function(kk) {
            return GR(kk)
          }))
        }), [Qk, Uk, GR, nk, Zk, Tk, wk, ck, yk, pk]),
        BR = (0, rk.useCallback)((function(kk) {
          kk.preventDefault(), kk.persist(), HR(kk);
          var Rk = hk(kk);
          if (Rk && kk.dataTransfer) try {
            kk.dataTransfer.dropEffect = "copy"
          } catch (jk) {}
          return Rk && Ck && Ck(kk), !1
        }), [Ck, nk]),
        IR = (0, rk.useCallback)((function(kk) {
          kk.preventDefault(), kk.persist(), HR(kk);
          var Rk = TR.current.filter((function(kk) {
              return Jk.current && Jk.current.contains(kk)
            })),
            jk = Rk.indexOf(kk.target); - 1 !== jk && Rk.splice(jk, 1), TR.current = Rk, Rk.length > 0 || (ik({
            type: "setDraggedFiles",
            isDragActive: !1,
            isDragAccept: !1,
            isDragReject: !1
          }), hk(kk) && Ak && Ak(kk))
        }), [Jk, Ak, nk]),
        dR = (0, rk.useCallback)((function(kk, Rk) {
          var jk = [],
            rk = [];
          kk.forEach((function(kk) {
            var Rk = YR(sk(kk, Zk), 2),
              Yk = Rk[0],
              Qk = Rk[1],
              ck = YR(uk(kk, Tk, wk), 2),
              yk = ck[0],
              Uk = ck[1],
              Ak = pk ? pk(kk) : null;
            if (Yk && yk && !Ak) jk.push(kk);
            else {
              var Ck = [Qk, Uk];
              Ak && (Ck = Ck.concat(Ak)), rk.push({
                file: kk,
                errors: Ck.filter((function(kk) {
                  return kk
                }))
              })
            }
          })), (!ck && jk.length > 1 || ck && yk >= 1 && jk.length > yk) && (jk.forEach((function(kk) {
            rk.push({
              file: kk,
              errors: [Vk]
            })
          })), jk.splice(0)), ik({
            acceptedFiles: jk,
            fileRejections: rk,
            type: "setFiles"
          }), Ek && Ek(jk, rk, Rk), rk.length > 0 && Lk && Lk(rk, Rk), jk.length > 0 && Gk && Gk(jk, Rk)
        }), [ik, ck, Zk, Tk, wk, yk, Ek, Gk, Lk, pk]),
        lR = (0, rk.useCallback)((function(kk) {
          kk.preventDefault(), kk.persist(), HR(kk), TR.current = [], hk(kk) && Promise.resolve(Qk(kk)).then((function(Rk) {
            mk(kk) && !nk || dR(Rk, kk)
          })).catch((function(kk) {
            return GR(kk)
          })), ik({
            type: "reset"
          })
        }), [Qk, dR, GR, nk]),
        SR = (0, rk.useCallback)((function() {
          if (QR.current) {
            ik({
              type: "openDialog"
            }), Xk();
            var kk = {
              multiple: ck,
              types: tk
            };
            window.showOpenFilePicker(kk).then((function(kk) {
              return Qk(kk)
            })).then((function(kk) {
              dR(kk, null), ik({
                type: "closeDialog"
              })
            })).catch((function(kk) {
              var Rk;
              (Rk = kk) instanceof DOMException && ("AbortError" === Rk.name || Rk.code === Rk.ABORT_ERR) ? (xk(kk), ik({
                type: "closeDialog"
              })) : ! function(kk) {
                return kk instanceof DOMException && ("SecurityError" === kk.name || kk.code === kk.SECURITY_ERR)
              }(kk) ? GR(kk) : (QR.current = !1, Nk.current ? (Nk.current.value = null, Nk.current.click()) : GR(new Error("Cannot open the file picker because the https://developer.mozilla.org/en-US/docs/Web/API/File_System_Access_API is not supported and no <input> was provided.")))
            }))
          } else Nk.current && (ik({
            type: "openDialog"
          }), Xk(), Nk.current.value = null, Nk.current.click())
        }), [ik, Xk, xk, Bk, dR, GR, tk, ck]),
        qR = (0, rk.useCallback)((function(kk) {
          Jk.current && Jk.current.isEqualNode(kk.target) && (" " !== kk.key && "Enter" !== kk.key && 32 !== kk.keyCode && 13 !== kk.keyCode || (kk.preventDefault(), SR()))
        }), [Jk, SR]),
        nR = (0, rk.useCallback)((function() {
          ik({
            type: "focus"
          })
        }), []),
        KR = (0, rk.useCallback)((function() {
          ik({
            type: "blur"
          })
        }), []),
        aR = (0, rk.useCallback)((function() {
          lk || (! function() {
            var kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window.navigator.userAgent;
            return function(kk) {
              return -1 !== kk.indexOf("MSIE") || -1 !== kk.indexOf("Trident/")
            }(kk) || function(kk) {
              return -1 !== kk.indexOf("Edge/")
            }(kk)
          }() ? SR() : setTimeout(SR, 0))
        }), [lk, SR]),
        pR = function(kk) {
          return Yk ? null : kk
        },
        zR = function(kk) {
          return Sk ? null : pR(kk)
        },
        FR = function(kk) {
          return qk ? null : pR(kk)
        },
        HR = function(kk) {
          nk && kk.stopPropagation()
        },
        ZR = (0, rk.useMemo)((function() {
          return function() {
            var kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
              Rk = kk.refKey,
              jk = void 0 === Rk ? "ref" : Rk,
              rk = kk.role,
              Qk = kk.onKeyDown,
              wk = kk.onFocus,
              Tk = kk.onBlur,
              ck = kk.onClick,
              yk = kk.onDragEnter,
              Uk = kk.onDragOver,
              Ak = kk.onDragLeave,
              Ck = kk.onDrop,
              Ek = UR(kk, RR);
            return cR(cR(yR({
              onKeyDown: zR(ek(Qk, qR)),
              onFocus: zR(ek(wk, nR)),
              onBlur: zR(ek(Tk, KR)),
              onClick: pR(ek(ck, aR)),
              onDragEnter: FR(ek(yk, bR)),
              onDragOver: FR(ek(Uk, BR)),
              onDragLeave: FR(ek(Ak, IR)),
              onDrop: FR(ek(Ck, lR)),
              role: "string" === typeof rk && "" !== rk ? rk : "presentation"
            }, jk, Jk), Yk || Sk ? {} : {
              tabIndex: 0
            }), Ek)
          }
        }), [Jk, qR, nR, KR, aR, bR, BR, IR, lR, Sk, qk, Yk]),
        oR = (0, rk.useCallback)((function(kk) {
          kk.stopPropagation()
        }), []),
        tR = (0, rk.useMemo)((function() {
          return function() {
            var kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
              Rk = kk.refKey,
              jk = void 0 === Rk ? "ref" : Rk,
              rk = kk.onChange,
              Yk = kk.onClick,
              Qk = UR(kk, jR);
            return cR(cR({}, yR({
              accept: Zk,
              multiple: ck,
              type: "file",
              style: {
                display: "none"
              },
              onChange: pR(ek(rk, lR)),
              onClick: pR(ek(Yk, oR)),
              tabIndex: -1
            }, jk, Nk)), Qk)
          }
        }), [Nk, jk, ck, lR, Yk]);
      return cR(cR({}, fk), {}, {
        dF: Mk && !Yk,
        getRootProps: ZR,
        getInputProps: tR,
        rootRef: Jk,
        inputRef: Nk,
        open: pR(SR)
      })
    }

    function LR(kk, Rk) {
      switch (Rk.type) {
        case "focus":
          return cR(cR({}, kk), {}, {
            dF: !0
          });
        case "blur":
          return cR(cR({}, kk), {}, {
            dF: !1
          });
        case "openDialog":
          return cR(cR({}, ER), {}, {
            isFileDialogActive: !0
          });
        case "closeDialog":
          return cR(cR({}, kk), {}, {
            isFileDialogActive: !1
          });
        case "setDraggedFiles":
          return cR(cR({}, kk), {}, {
            isDragActive: Rk.isDragActive,
            isDragAccept: Rk.isDragAccept,
            isDragReject: Rk.isDragReject
          });
        case "setFiles":
          return cR(cR({}, kk), {}, {
            acceptedFiles: Rk.acceptedFiles,
            fileRejections: Rk.fileRejections
          });
        case "reset":
          return cR({}, ER);
        default:
          return kk
      }
    }

    function DR() {}
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);