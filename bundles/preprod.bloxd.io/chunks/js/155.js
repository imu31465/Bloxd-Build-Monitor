export const id = 155;
export const ids = [155];
export const modules = {
  8827: (kk, ek) => {
    ek.c = function(kk, ek) {
      if (kk && ek) {
        var Ck = Array.isArray(ek) ? ek : ek.split(","),
          Xk = kk.name || "",
          Sk = (kk.type || "").toLowerCase(),
          Tk = Sk.replace(/\/.*$/, "");
        return Ck.some((function(kk) {
          var ek = kk.trim().toLowerCase();
          return "." === ek.charAt(0) ? Xk.toLowerCase().endsWith(ek) : ek.endsWith("/*") ? Tk === ek.replace(/\/.*$/, "") : Sk === ek
        }))
      }
      return !0
    }
  },
  8803: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Ke
    });
    var Xk = Ck(62),
      Sk = Ck(8807),
      Tk = Ck.n(Sk);

    function wk(kk, ek, Ck, Xk) {
      return new(Ck || (Ck = Promise))((function(Sk, Tk) {
        function wk(kk) {
          try {
            Gk(Xk.next(kk))
          } catch (ek) {
            Tk(ek)
          }
        }

        function ik(kk) {
          try {
            Gk(Xk.throw(kk))
          } catch (ek) {
            Tk(ek)
          }
        }

        function Gk(kk) {
          var ek;
          kk.done ? Sk(kk.value) : (ek = kk.value, ek instanceof Ck ? ek : new Ck((function(kk) {
            kk(ek)
          }))).then(wk, ik)
        }
        Gk((Xk = Xk.apply(kk, ek || [])).next())
      }))
    }

    function ik(kk, ek) {
      var Ck, Xk, Sk, Tk, wk = {
        label: 0,
        sent: function() {
          if (1 & Sk[0]) throw Sk[1];
          return Sk[1]
        },
        trys: [],
        ops: []
      };
      return Tk = {
        next: ik(0),
        throw: ik(1),
        return: ik(2)
      }, "function" === typeof Symbol && (Tk[Symbol.iterator] = function() {
        return this
      }), Tk;

      function ik(ik) {
        return function(Gk) {
          return function(ik) {
            if (Ck) throw new TypeError("Generator is already executing.");
            for (; Tk && (Tk = 0, ik[0] && (wk = 0)), wk;) try {
              if (Ck = 1, Xk && (Sk = 2 & ik[0] ? Xk.return : ik[0] ? Xk.throw || ((Sk = Xk.return) && Sk.call(Xk), 0) : Xk.next) && !(Sk = Sk.call(Xk, ik[1])).done) return Sk;
              switch (Xk = 0, Sk && (ik = [2 & ik[0], Sk.value]), ik[0]) {
                case 0:
                case 1:
                  Sk = ik;
                  break;
                case 4:
                  return wk.label++, {
                    value: ik[1],
                    done: !1
                  };
                case 5:
                  wk.label++, Xk = ik[1], ik = [0];
                  continue;
                case 7:
                  ik = wk.ops.pop(), wk.trys.pop();
                  continue;
                default:
                  if (!(Sk = (Sk = wk.trys).length > 0 && Sk[Sk.length - 1]) && (6 === ik[0] || 2 === ik[0])) {
                    wk = 0;
                    continue
                  }
                  if (3 === ik[0] && (!Sk || ik[1] > Sk[0] && ik[1] < Sk[3])) {
                    wk.label = ik[1];
                    break
                  }
                  if (6 === ik[0] && wk.label < Sk[1]) {
                    wk.label = Sk[1], Sk = ik;
                    break
                  }
                  if (Sk && wk.label < Sk[2]) {
                    wk.label = Sk[2], wk.ops.push(ik);
                    break
                  }
                  Sk[2] && wk.ops.pop(), wk.trys.pop();
                  continue
              }
              ik = ek.call(kk, wk)
            } catch (Gk) {
              ik = [6, Gk], Xk = 0
            } finally {
              Ck = Sk = 0
            }
            if (5 & ik[0]) throw ik[1];
            return {
              value: ik[0] ? ik[1] : void 0,
              done: !0
            }
          }([ik, Gk])
        }
      }
    }
    Object.create;

    function Gk(kk, ek) {
      var Ck = "function" === typeof Symbol && kk[Symbol.iterator];
      if (!Ck) return kk;
      var Xk, Sk, Tk = Ck.call(kk),
        wk = [];
      try {
        for (;
          (void 0 === ek || ek-- > 0) && !(Xk = Tk.next()).done;) wk.push(Xk.value)
      } catch (ik) {
        Sk = {
          error: ik
        }
      } finally {
        try {
          Xk && !Xk.done && (Ck = Tk.return) && Ck.call(Tk)
        } finally {
          if (Sk) throw Sk.error
        }
      }
      return wk
    }

    function Vk(kk, ek, Ck) {
      if (Ck || 2 === arguments.length)
        for (var Xk, Sk = 0, Tk = ek.length; Sk < Tk; Sk++) !Xk && Sk in ek || (Xk || (Xk = Array.prototype.slice.call(ek, 0, Sk)), Xk[Sk] = ek[Sk]);
      return kk.concat(Xk || Array.prototype.slice.call(ek))
    }
    Object.create;
    "function" === typeof SuppressedError && SuppressedError;
    var Yk = new Map([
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
      ["Qw", "application/vnd.ms-outlook"]
    ]);

    function dk(kk, ek) {
      var Ck = function(kk) {
        var ek = kk.name;
        if (ek && -1 !== ek.lastIndexOf(".") && !kk.type) {
          var Ck = ek.split(".").pop().toLowerCase(),
            Xk = Yk.get(Ck);
          Xk && Object.defineProperty(kk, "type", {
            value: Xk,
            writable: !1,
            configurable: !1,
            enumerable: !0
          })
        }
        return kk
      }(kk);
      if ("string" !== typeof Ck.path) {
        var Xk = kk.webkitRelativePath;
        Object.defineProperty(Ck, "path", {
          value: "string" === typeof ek ? ek : "string" === typeof Xk && Xk.length > 0 ? Xk : kk.name,
          writable: !1,
          configurable: !1,
          enumerable: !0
        })
      }
      return Ck
    }
    var uk = [".DS_Store", "Thumbs.db"];

    function Kk(kk) {
      return "object" === typeof kk && null !== kk
    }

    function Qk(kk) {
      return ck(kk.target.files).map((function(kk) {
        return dk(kk)
      }))
    }

    function Jk(kk) {
      return wk(this, void 0, void 0, (function() {
        return ik(this, (function(ek) {
          switch (ek.label) {
            case 0:
              return [4, Promise.all(kk.map((function(kk) {
                return kk.getFile()
              })))];
            case 1:
              return [2, ek.sent().map((function(kk) {
                return dk(kk)
              }))]
          }
        }))
      }))
    }

    function Pk(kk, ek) {
      return wk(this, void 0, void 0, (function() {
        var Ck;
        return ik(this, (function(Xk) {
          switch (Xk.label) {
            case 0:
              return kk.items ? (Ck = ck(kk.items).filter((function(kk) {
                return "file" === kk.kind
              })), "drop" !== ek ? [2, Ck] : [4, Promise.all(Ck.map(Ak))]) : [3, 2];
            case 1:
              return [2, xk(yk(Xk.sent()))];
            case 2:
              return [2, xk(ck(kk.files).map((function(kk) {
                return dk(kk)
              })))]
          }
        }))
      }))
    }

    function xk(kk) {
      return kk.filter((function(kk) {
        return -1 === uk.indexOf(kk.name)
      }))
    }

    function ck(kk) {
      if (null === kk) return [];
      for (var ek = [], Ck = 0; Ck < kk.length; Ck++) {
        var Xk = kk[Ck];
        ek.push(Xk)
      }
      return ek
    }

    function Ak(kk) {
      if ("function" !== typeof kk.webkitGetAsEntry) return Uk(kk);
      var ek = kk.webkitGetAsEntry();
      return ek && ek.isDirectory ? lk(ek) : Uk(kk)
    }

    function yk(kk) {
      return kk.reduce((function(kk, ek) {
        return Vk(Vk([], Gk(kk), !1), Gk(Array.isArray(ek) ? yk(ek) : [ek]), !1)
      }), [])
    }

    function Uk(kk) {
      var ek = kk.getAsFile();
      if (!ek) return Promise.reject("".concat(kk, " is not a File"));
      var Ck = dk(ek);
      return Promise.resolve(Ck)
    }

    function Rk(kk) {
      return wk(this, void 0, void 0, (function() {
        return ik(this, (function(ek) {
          return [2, kk.isDirectory ? lk(kk) : pk(kk)]
        }))
      }))
    }

    function lk(kk) {
      var ek = kk.createReader();
      return new Promise((function(kk, Ck) {
        var Xk = [];
        ! function Sk() {
          var Tk = this;
          ek.readEntries((function(ek) {
            return wk(Tk, void 0, void 0, (function() {
              var Tk, wk, Gk;
              return ik(this, (function(ik) {
                switch (ik.label) {
                  case 0:
                    if (ek.length) return [3, 5];
                    ik.label = 1;
                  case 1:
                    return ik.trys.push([1, 3, , 4]), [4, Promise.all(Xk)];
                  case 2:
                    return Tk = ik.sent(), kk(Tk), [3, 4];
                  case 3:
                    return wk = ik.sent(), Ck(wk), [3, 4];
                  case 4:
                    return [3, 6];
                  case 5:
                    Gk = Promise.all(ek.map(Rk)), Xk.push(Gk), Sk(), ik.label = 6;
                  case 6:
                    return [2]
                }
              }))
            }))
          }), (function(kk) {
            Ck(kk)
          }))
        }()
      }))
    }

    function pk(kk) {
      return wk(this, void 0, void 0, (function() {
        return ik(this, (function(ek) {
          return [2, new Promise((function(ek, Ck) {
            kk.file((function(Ck) {
              var Xk = dk(Ck, kk.fullPath);
              ek(Xk)
            }), (function(kk) {
              Ck(kk)
            }))
          }))]
        }))
      }))
    }
    var nk = Ck(8827);

    function fk(kk) {
      return function(kk) {
        if (Array.isArray(kk)) return Mk(kk)
      }(kk) || function(kk) {
        if ("undefined" !== typeof Symbol && null != kk[Symbol.iterator] || null != kk["@@iterator"]) return Array.from(kk)
      }(kk) || rk(kk) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Zk(kk, ek) {
      var Ck = Object.keys(kk);
      if (Object.getOwnPropertySymbols) {
        var Xk = Object.getOwnPropertySymbols(kk);
        ek && (Xk = Xk.filter((function(ek) {
          return Object.getOwnPropertyDescriptor(kk, ek).enumerable
        }))), Ck.push.apply(Ck, Xk)
      }
      return Ck
    }

    function ak(kk) {
      for (var ek = 1; ek < arguments.length; ek++) {
        var Ck = null != arguments[ek] ? arguments[ek] : {};
        ek % 2 ? Zk(Object(Ck), !0).forEach((function(ek) {
          qk(kk, ek, Ck[ek])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(kk, Object.getOwnPropertyDescriptors(Ck)) : Zk(Object(Ck)).forEach((function(ek) {
          Object.defineProperty(kk, ek, Object.getOwnPropertyDescriptor(Ck, ek))
        }))
      }
      return kk
    }

    function qk(kk, ek, Ck) {
      return ek in kk ? Object.defineProperty(kk, ek, {
        value: Ck,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : kk[ek] = Ck, kk
    }

    function bk(kk, ek) {
      return function(kk) {
        if (Array.isArray(kk)) return kk
      }(kk) || function(kk, ek) {
        var Ck = null == kk ? null : "undefined" !== typeof Symbol && kk[Symbol.iterator] || kk["@@iterator"];
        if (null == Ck) return;
        var Xk, Sk, Tk = [],
          wk = !0,
          ik = !1;
        try {
          for (Ck = Ck.call(kk); !(wk = (Xk = Ck.next()).done) && (Tk.push(Xk.value), !ek || Tk.length !== ek); wk = !0);
        } catch (Gk) {
          ik = !0, Sk = Gk
        } finally {
          try {
            wk || null == Ck.return || Ck.return()
          } finally {
            if (ik) throw Sk
          }
        }
        return Tk
      }(kk, ek) || rk(kk, ek) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function rk(kk, ek) {
      if (kk) {
        if ("string" === typeof kk) return Mk(kk, ek);
        var Ck = Object.prototype.toString.call(kk).slice(8, -1);
        return "Object" === Ck && kk.constructor && (Ck = kk.constructor.name), "Map" === Ck || "Set" === Ck ? Array.from(kk) : "Arguments" === Ck || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Ck) ? Mk(kk, ek) : void 0
      }
    }

    function Mk(kk, ek) {
      (null == ek || ek > kk.length) && (ek = kk.length);
      for (var Ck = 0, Xk = new Array(ek); Ck < ek; Ck++) Xk[Ck] = kk[Ck];
      return Xk
    }
    var jk = "file-invalid-type",
      Lk = "file-too-large",
      zk = "file-too-small",
      hk = "too-many-files",
      Dk = function(kk) {
        kk = Array.isArray(kk) && 1 === kk.length ? kk[0] : kk;
        var ek = Array.isArray(kk) ? "one of ".concat(kk.join(", ")) : kk;
        return {
          code: jk,
          message: "File type must be ".concat(ek)
        }
      },
      Ek = function(kk) {
        return {
          code: Lk,
          message: "File is larger than ".concat(kk, " ").concat(1 === kk ? "byte" : "bytes")
        }
      },
      sk = function(kk) {
        return {
          code: zk,
          message: "File is smaller than ".concat(kk, " ").concat(1 === kk ? "byte" : "bytes")
        }
      },
      Ik = {
        code: hk,
        message: "Too many files"
      };

    function tk(kk, ek) {
      var Ck = "application/x-moz-file" === kk.type || (0, nk.c)(kk, ek);
      return [Ck, Ck ? null : Dk(ek)]
    }

    function Wk(kk, ek, Ck) {
      if (Hk(kk.size))
        if (Hk(ek) && Hk(Ck)) {
          if (kk.size > Ck) return [!1, Ek(Ck)];
          if (kk.size < ek) return [!1, sk(ek)]
        } else {
          if (Hk(ek) && kk.size < ek) return [!1, sk(ek)];
          if (Hk(Ck) && kk.size > Ck) return [!1, Ek(Ck)]
        } return [!0, null]
    }

    function Hk(kk) {
      return void 0 !== kk && null !== kk
    }

    function vk(kk) {
      return "function" === typeof kk.isPropagationStopped ? kk.isPropagationStopped() : "undefined" !== typeof kk.cancelBubble && kk.cancelBubble
    }

    function mk(kk) {
      return kk.dataTransfer ? Array.prototype.some.call(kk.dataTransfer.types, (function(kk) {
        return "Files" === kk || "application/x-moz-file" === kk
      })) : !!kk.target && !!kk.target.files
    }

    function Ok(kk) {
      kk.preventDefault()
    }

    function gk() {
      for (var kk = arguments.length, ek = new Array(kk), Ck = 0; Ck < kk; Ck++) ek[Ck] = arguments[Ck];
      return function(kk) {
        for (var Ck = arguments.length, Xk = new Array(Ck > 1 ? Ck - 1 : 0), Sk = 1; Sk < Ck; Sk++) Xk[Sk - 1] = arguments[Sk];
        return ek.some((function(ek) {
          return !vk(kk) && ek && ek.apply(void 0, [kk].concat(Xk)), vk(kk)
        }))
      }
    }

    function Nk(kk) {
      return "audio/*" === kk || "video/*" === kk || "image/*" === kk || "text/*" === kk || /\w+\/[-+.\w]+/g.test(kk)
    }

    function Bk(kk) {
      return /^.*\.[\w]+$/.test(kk)
    }
    var Fk = ["children"],
      ke = ["open"],
      ee = ["refKey", "role", "onKeyDown", "onFocus", "onBlur", "onClick", "onDragEnter", "onDragOver", "onDragLeave", "onDrop"],
      Ce = ["refKey", "onChange", "onClick"];

    function Xe(kk) {
      return function(kk) {
        if (Array.isArray(kk)) return Te(kk)
      }(kk) || function(kk) {
        if ("undefined" !== typeof Symbol && null != kk[Symbol.iterator] || null != kk["@@iterator"]) return Array.from(kk)
      }(kk) || oe(kk) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Se(kk, ek) {
      return function(kk) {
        if (Array.isArray(kk)) return kk
      }(kk) || function(kk, ek) {
        var Ck = null == kk ? null : "undefined" !== typeof Symbol && kk[Symbol.iterator] || kk["@@iterator"];
        if (null == Ck) return;
        var Xk, Sk, Tk = [],
          wk = !0,
          ik = !1;
        try {
          for (Ck = Ck.call(kk); !(wk = (Xk = Ck.next()).done) && (Tk.push(Xk.value), !ek || Tk.length !== ek); wk = !0);
        } catch (Gk) {
          ik = !0, Sk = Gk
        } finally {
          try {
            wk || null == Ck.return || Ck.return()
          } finally {
            if (ik) throw Sk
          }
        }
        return Tk
      }(kk, ek) || oe(kk, ek) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function oe(kk, ek) {
      if (kk) {
        if ("string" === typeof kk) return Te(kk, ek);
        var Ck = Object.prototype.toString.call(kk).slice(8, -1);
        return "Object" === Ck && kk.constructor && (Ck = kk.constructor.name), "Map" === Ck || "Set" === Ck ? Array.from(kk) : "Arguments" === Ck || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Ck) ? Te(kk, ek) : void 0
      }
    }

    function Te(kk, ek) {
      (null == ek || ek > kk.length) && (ek = kk.length);
      for (var Ck = 0, Xk = new Array(ek); Ck < ek; Ck++) Xk[Ck] = kk[Ck];
      return Xk
    }

    function we(kk, ek) {
      var Ck = Object.keys(kk);
      if (Object.getOwnPropertySymbols) {
        var Xk = Object.getOwnPropertySymbols(kk);
        ek && (Xk = Xk.filter((function(ek) {
          return Object.getOwnPropertyDescriptor(kk, ek).enumerable
        }))), Ck.push.apply(Ck, Xk)
      }
      return Ck
    }

    function ie(kk) {
      for (var ek = 1; ek < arguments.length; ek++) {
        var Ck = null != arguments[ek] ? arguments[ek] : {};
        ek % 2 ? we(Object(Ck), !0).forEach((function(ek) {
          Ge(kk, ek, Ck[ek])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(kk, Object.getOwnPropertyDescriptors(Ck)) : we(Object(Ck)).forEach((function(ek) {
          Object.defineProperty(kk, ek, Object.getOwnPropertyDescriptor(Ck, ek))
        }))
      }
      return kk
    }

    function Ge(kk, ek, Ck) {
      return ek in kk ? Object.defineProperty(kk, ek, {
        value: Ck,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : kk[ek] = Ck, kk
    }

    function Ve(kk, ek) {
      if (null == kk) return {};
      var Ck, Xk, Sk = function(kk, ek) {
        if (null == kk) return {};
        var Ck, Xk, Sk = {},
          Tk = Object.keys(kk);
        for (Xk = 0; Xk < Tk.length; Xk++) Ck = Tk[Xk], ek.indexOf(Ck) >= 0 || (Sk[Ck] = kk[Ck]);
        return Sk
      }(kk, ek);
      if (Object.getOwnPropertySymbols) {
        var Tk = Object.getOwnPropertySymbols(kk);
        for (Xk = 0; Xk < Tk.length; Xk++) Ck = Tk[Xk], ek.indexOf(Ck) >= 0 || Object.prototype.propertyIsEnumerable.call(kk, Ck) && (Sk[Ck] = kk[Ck])
      }
      return Sk
    }
    var Ye = (0, Xk.forwardRef)((function(kk, ek) {
      var Ck = kk.children,
        Sk = Ke(Ve(kk, Fk)),
        Tk = Sk.open,
        wk = Ve(Sk, ke);
      return (0, Xk.useImperativeHandle)(ek, (function() {
        return {
          open: Tk
        }
      }), [Tk]), Xk.createElement(Xk.Fragment, null, Ck(ie(ie({}, wk), {}, {
        open: Tk
      })))
    }));
    Ye.displayName = "Dropzone";
    var de = {
      disabled: !1,
      getFilesFromEvent: function(kk) {
        return wk(this, void 0, void 0, (function() {
          return ik(this, (function(ek) {
            return Kk(kk) && Kk(kk.dataTransfer) ? [2, Pk(kk.dataTransfer, kk.type)] : function(kk) {
              return Kk(kk) && Kk(kk.target)
            }(kk) ? [2, Qk(kk)] : Array.isArray(kk) && kk.every((function(kk) {
              return "getFile" in kk && "function" === typeof kk.getFile
            })) ? [2, Jk(kk)] : [2, []]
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
    Ye.defaultProps = de, Ye.propTypes = {
      children: Tk().func,
      accept: Tk().objectOf(Tk().arrayOf(Tk().string)),
      multiple: Tk().bool,
      preventDropOnDocument: Tk().bool,
      noClick: Tk().bool,
      noKeyboard: Tk().bool,
      noDrag: Tk().bool,
      noDragEventsBubbling: Tk().bool,
      minSize: Tk().number,
      maxSize: Tk().number,
      maxFiles: Tk().number,
      disabled: Tk().bool,
      getFilesFromEvent: Tk().func,
      onFileDialogCancel: Tk().func,
      onFileDialogOpen: Tk().func,
      useFsAccessApi: Tk().bool,
      autoFocus: Tk().bool,
      onDragEnter: Tk().func,
      onDragLeave: Tk().func,
      onDragOver: Tk().func,
      onDrop: Tk().func,
      onDropAccepted: Tk().func,
      onDropRejected: Tk().func,
      onError: Tk().func,
      validator: Tk().func
    };
    var ue = {
      isFocused: !1,
      isFileDialogActive: !1,
      isDragActive: !1,
      isDragAccept: !1,
      isDragReject: !1,
      acceptedFiles: [],
      fileRejections: []
    };

    function Ke() {
      var kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        ek = ie(ie({}, de), kk),
        Ck = ek.accept,
        Sk = ek.disabled,
        Tk = ek.getFilesFromEvent,
        wk = ek.maxSize,
        ik = ek.minSize,
        Gk = ek.multiple,
        Vk = ek.maxFiles,
        Yk = ek.onDragEnter,
        dk = ek.onDragLeave,
        uk = ek.onDragOver,
        Kk = ek.onDrop,
        Qk = ek.onDropAccepted,
        Jk = ek.onDropRejected,
        Pk = ek.onFileDialogCancel,
        xk = ek.onFileDialogOpen,
        ck = ek.useFsAccessApi,
        Ak = ek.autoFocus,
        yk = ek.preventDropOnDocument,
        Uk = ek.noClick,
        Rk = ek.noKeyboard,
        lk = ek.noDrag,
        pk = ek.noDragEventsBubbling,
        nk = ek.onError,
        Zk = ek.validator,
        rk = (0, Xk.useMemo)((function() {
          return function(kk) {
            if (Hk(kk)) return Object.entries(kk).reduce((function(kk, ek) {
              var Ck = bk(ek, 2),
                Xk = Ck[0],
                Sk = Ck[1];
              return [].concat(fk(kk), [Xk], fk(Sk))
            }), []).filter((function(kk) {
              return Nk(kk) || Bk(kk)
            })).join(",")
          }(Ck)
        }), [Ck]),
        Mk = (0, Xk.useMemo)((function() {
          return function(kk) {
            return Hk(kk) ? [{
              description: "Files",
              accept: Object.entries(kk).filter((function(kk) {
                var ek = bk(kk, 2),
                  Ck = ek[0],
                  Xk = ek[1],
                  Sk = !0;
                return Nk(Ck) || (console.warn('Skipped "'.concat(Ck, '" because it is not a valid MIME type. Check https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types/Common_types for a list of valid MIME types.')), Sk = !1), Array.isArray(Xk) && Xk.every(Bk) || (console.warn('Skipped "'.concat(Ck, '" because an invalid file extension was provided.')), Sk = !1), Sk
              })).reduce((function(kk, ek) {
                var Ck = bk(ek, 2),
                  Xk = Ck[0],
                  Sk = Ck[1];
                return ak(ak({}, kk), {}, qk({}, Xk, Sk))
              }), {})
            }] : kk
          }(Ck)
        }), [Ck]),
        jk = (0, Xk.useMemo)((function() {
          return "function" === typeof xk ? xk : Je
        }), [xk]),
        Lk = (0, Xk.useMemo)((function() {
          return "function" === typeof Pk ? Pk : Je
        }), [Pk]),
        zk = (0, Xk.useRef)(null),
        hk = (0, Xk.useRef)(null),
        Dk = Se((0, Xk.useReducer)(Qe, ue), 2),
        Ek = Dk[0],
        sk = Dk[1],
        Fk = Ek.isFocused,
        ke = Ek.isFileDialogActive,
        oe = (0, Xk.useRef)("undefined" !== typeof window && window.isSecureContext && ck && "showOpenFilePicker" in window),
        Te = function() {
          !oe.current && ke && setTimeout((function() {
            hk.current && (hk.current.files.length || (sk({
              type: "closeDialog"
            }), Lk()))
          }), 300)
        };
      (0, Xk.useEffect)((function() {
        return window.addEventListener("focus", Te, !1),
          function() {
            window.removeEventListener("focus", Te, !1)
          }
      }), [hk, ke, Lk, oe]);
      var we = (0, Xk.useRef)([]),
        Ye = function(kk) {
          zk.current && zk.current.contains(kk.target) || (kk.preventDefault(), we.current = [])
        };
      (0, Xk.useEffect)((function() {
        return yk && (document.addEventListener("dragover", Ok, !1), document.addEventListener("drop", Ye, !1)),
          function() {
            yk && (document.removeEventListener("dragover", Ok), document.removeEventListener("drop", Ye))
          }
      }), [zk, yk]), (0, Xk.useEffect)((function() {
        return !Sk && Ak && zk.current && zk.current.focus(),
          function() {}
      }), [zk, Ak, Sk]);
      var Ke = (0, Xk.useCallback)((function(kk) {
          nk ? nk(kk) : console.error(kk)
        }), [nk]),
        Pe = (0, Xk.useCallback)((function(kk) {
          kk.preventDefault(), kk.persist(), qe(kk), we.current = [].concat(Xe(we.current), [kk.target]), mk(kk) && Promise.resolve(Tk(kk)).then((function(ek) {
            if (!vk(kk) || pk) {
              var Ck = ek.length,
                Xk = Ck > 0 && function(kk) {
                  var ek = kk.files,
                    Ck = kk.accept,
                    Xk = kk.minSize,
                    Sk = kk.maxSize,
                    Tk = kk.multiple,
                    wk = kk.maxFiles,
                    ik = kk.validator;
                  return !(!Tk && ek.length > 1 || Tk && wk >= 1 && ek.length > wk) && ek.every((function(kk) {
                    var ek = bk(tk(kk, Ck), 1)[0],
                      Tk = bk(Wk(kk, Xk, Sk), 1)[0],
                      wk = ik ? ik(kk) : null;
                    return ek && Tk && !wk
                  }))
                }({
                  files: ek,
                  accept: rk,
                  minSize: ik,
                  maxSize: wk,
                  multiple: Gk,
                  maxFiles: Vk,
                  validator: Zk
                });
              sk({
                isDragAccept: Xk,
                isDragReject: Ck > 0 && !Xk,
                isDragActive: !0,
                type: "setDraggedFiles"
              }), Yk && Yk(kk)
            }
          })).catch((function(kk) {
            return Ke(kk)
          }))
        }), [Tk, Yk, Ke, pk, rk, ik, wk, Gk, Vk, Zk]),
        xe = (0, Xk.useCallback)((function(kk) {
          kk.preventDefault(), kk.persist(), qe(kk);
          var ek = mk(kk);
          if (ek && kk.dataTransfer) try {
            kk.dataTransfer.dropEffect = "copy"
          } catch (Ck) {}
          return ek && uk && uk(kk), !1
        }), [uk, pk]),
        ce = (0, Xk.useCallback)((function(kk) {
          kk.preventDefault(), kk.persist(), qe(kk);
          var ek = we.current.filter((function(kk) {
              return zk.current && zk.current.contains(kk)
            })),
            Ck = ek.indexOf(kk.target); - 1 !== Ck && ek.splice(Ck, 1), we.current = ek, ek.length > 0 || (sk({
            type: "setDraggedFiles",
            isDragActive: !1,
            isDragAccept: !1,
            isDragReject: !1
          }), mk(kk) && dk && dk(kk))
        }), [zk, dk, pk]),
        Ae = (0, Xk.useCallback)((function(kk, ek) {
          var Ck = [],
            Xk = [];
          kk.forEach((function(kk) {
            var ek = Se(tk(kk, rk), 2),
              Sk = ek[0],
              Tk = ek[1],
              Gk = Se(Wk(kk, ik, wk), 2),
              Vk = Gk[0],
              Yk = Gk[1],
              dk = Zk ? Zk(kk) : null;
            if (Sk && Vk && !dk) Ck.push(kk);
            else {
              var uk = [Tk, Yk];
              dk && (uk = uk.concat(dk)), Xk.push({
                file: kk,
                errors: uk.filter((function(kk) {
                  return kk
                }))
              })
            }
          })), (!Gk && Ck.length > 1 || Gk && Vk >= 1 && Ck.length > Vk) && (Ck.forEach((function(kk) {
            Xk.push({
              file: kk,
              errors: [Ik]
            })
          })), Ck.splice(0)), sk({
            acceptedFiles: Ck,
            fileRejections: Xk,
            type: "setFiles"
          }), Kk && Kk(Ck, Xk, ek), Xk.length > 0 && Jk && Jk(Xk, ek), Ck.length > 0 && Qk && Qk(Ck, ek)
        }), [sk, Gk, rk, ik, wk, Vk, Kk, Qk, Jk, Zk]),
        ye = (0, Xk.useCallback)((function(kk) {
          kk.preventDefault(), kk.persist(), qe(kk), we.current = [], mk(kk) && Promise.resolve(Tk(kk)).then((function(ek) {
            vk(kk) && !pk || Ae(ek, kk)
          })).catch((function(kk) {
            return Ke(kk)
          })), sk({
            type: "reset"
          })
        }), [Tk, Ae, Ke, pk]),
        Ue = (0, Xk.useCallback)((function() {
          if (oe.current) {
            sk({
              type: "openDialog"
            }), jk();
            var kk = {
              multiple: Gk,
              types: Mk
            };
            window.showOpenFilePicker(kk).then((function(kk) {
              return Tk(kk)
            })).then((function(kk) {
              Ae(kk, null), sk({
                type: "closeDialog"
              })
            })).catch((function(kk) {
              var ek;
              (ek = kk) instanceof DOMException && ("AbortError" === ek.name || ek.code === ek.ABORT_ERR) ? (Lk(kk), sk({
                type: "closeDialog"
              })) : ! function(kk) {
                return kk instanceof DOMException && ("SecurityError" === kk.name || kk.code === kk.SECURITY_ERR)
              }(kk) ? Ke(kk) : (oe.current = !1, hk.current ? (hk.current.value = null, hk.current.click()) : Ke(new Error("Cannot open the file picker because the https://developer.mozilla.org/en-US/docs/Web/API/File_System_Access_API is not supported and no <input> was provided.")))
            }))
          } else hk.current && (sk({
            type: "openDialog"
          }), jk(), hk.current.value = null, hk.current.click())
        }), [sk, jk, Lk, ck, Ae, Ke, Mk, Gk]),
        Re = (0, Xk.useCallback)((function(kk) {
          zk.current && zk.current.isEqualNode(kk.target) && (" " !== kk.key && "Enter" !== kk.key && 32 !== kk.keyCode && 13 !== kk.keyCode || (kk.preventDefault(), Ue()))
        }), [zk, Ue]),
        le = (0, Xk.useCallback)((function() {
          sk({
            type: "focus"
          })
        }), []),
        pe = (0, Xk.useCallback)((function() {
          sk({
            type: "blur"
          })
        }), []),
        ne = (0, Xk.useCallback)((function() {
          Uk || (! function() {
            var kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window.navigator.userAgent;
            return function(kk) {
              return -1 !== kk.indexOf("MSIE") || -1 !== kk.indexOf("Trident/")
            }(kk) || function(kk) {
              return -1 !== kk.indexOf("Edge/")
            }(kk)
          }() ? Ue() : setTimeout(Ue, 0))
        }), [Uk, Ue]),
        fe = function(kk) {
          return Sk ? null : kk
        },
        Ze = function(kk) {
          return Rk ? null : fe(kk)
        },
        ae = function(kk) {
          return lk ? null : fe(kk)
        },
        qe = function(kk) {
          pk && kk.stopPropagation()
        },
        be = (0, Xk.useMemo)((function() {
          return function() {
            var kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
              ek = kk.refKey,
              Ck = void 0 === ek ? "ref" : ek,
              Xk = kk.role,
              Tk = kk.onKeyDown,
              wk = kk.onFocus,
              ik = kk.onBlur,
              Gk = kk.onClick,
              Vk = kk.onDragEnter,
              Yk = kk.onDragOver,
              dk = kk.onDragLeave,
              uk = kk.onDrop,
              Kk = Ve(kk, ee);
            return ie(ie(Ge({
              onKeyDown: Ze(gk(Tk, Re)),
              onFocus: Ze(gk(wk, le)),
              onBlur: Ze(gk(ik, pe)),
              onClick: fe(gk(Gk, ne)),
              onDragEnter: ae(gk(Vk, Pe)),
              onDragOver: ae(gk(Yk, xe)),
              onDragLeave: ae(gk(dk, ce)),
              onDrop: ae(gk(uk, ye)),
              role: "string" === typeof Xk && "" !== Xk ? Xk : "presentation"
            }, Ck, zk), Sk || Rk ? {} : {
              tabIndex: 0
            }), Kk)
          }
        }), [zk, Re, le, pe, ne, Pe, xe, ce, ye, Rk, lk, Sk]),
        re = (0, Xk.useCallback)((function(kk) {
          kk.stopPropagation()
        }), []),
        Me = (0, Xk.useMemo)((function() {
          return function() {
            var kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
              ek = kk.refKey,
              Ck = void 0 === ek ? "ref" : ek,
              Xk = kk.onChange,
              Sk = kk.onClick,
              Tk = Ve(kk, Ce);
            return ie(ie({}, Ge({
              accept: rk,
              multiple: Gk,
              type: "file",
              style: {
                display: "none"
              },
              onChange: fe(gk(Xk, ye)),
              onClick: fe(gk(Sk, re)),
              tabIndex: -1
            }, Ck, hk)), Tk)
          }
        }), [hk, Ck, Gk, ye, Sk]);
      return ie(ie({}, Ek), {}, {
        isFocused: Fk && !Sk,
        getRootProps: be,
        getInputProps: Me,
        rootRef: zk,
        inputRef: hk,
        open: fe(Ue)
      })
    }

    function Qe(kk, ek) {
      switch (ek.type) {
        case "focus":
          return ie(ie({}, kk), {}, {
            isFocused: !0
          });
        case "blur":
          return ie(ie({}, kk), {}, {
            isFocused: !1
          });
        case "openDialog":
          return ie(ie({}, ue), {}, {
            isFileDialogActive: !0
          });
        case "closeDialog":
          return ie(ie({}, kk), {}, {
            isFileDialogActive: !1
          });
        case "setDraggedFiles":
          return ie(ie({}, kk), {}, {
            isDragActive: ek.isDragActive,
            isDragAccept: ek.isDragAccept,
            isDragReject: ek.isDragReject
          });
        case "setFiles":
          return ie(ie({}, kk), {}, {
            acceptedFiles: ek.acceptedFiles,
            fileRejections: ek.fileRejections
          });
        case "reset":
          return ie({}, ue);
        default:
          return kk
      }
    }

    function Je() {}
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);