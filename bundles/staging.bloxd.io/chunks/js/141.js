export const id = 141;
export const ids = [141];
export const modules = {
  7188: (rr, Wr) => {
    Wr.d = function(rr, Wr) {
      if (rr && Wr) {
        var or = Array.isArray(Wr) ? Wr : Wr.split(","),
          mr = rr.name || "",
          xr = (rr.type || "").toLowerCase(),
          Vr = xr.replace(/\/.*$/, "");
        return or.some((function(rr) {
          var Wr = rr.trim().toLowerCase();
          return "." === Wr.charAt(0) ? mr.toLowerCase().endsWith(Wr) : Wr.endsWith("/*") ? Vr === Wr.replace(/\/.*$/, "") : xr === Wr
        }))
      }
      return !0
    }
  },
  7172: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => EW
    });
    var mr = or(68),
      xr = or(7174),
      Vr = or.n(xr);

    function Zr(rr, Wr, or, mr) {
      return new(or || (or = Promise))((function(xr, Vr) {
        function Zr(rr) {
          try {
            Rr(mr.next(rr))
          } catch (Wr) {
            Vr(Wr)
          }
        }

        function dr(rr) {
          try {
            Rr(mr.throw(rr))
          } catch (Wr) {
            Vr(Wr)
          }
        }

        function Rr(rr) {
          var Wr;
          rr.done ? xr(rr.value) : (Wr = rr.value, Wr instanceof or ? Wr : new or((function(rr) {
            rr(Wr)
          }))).then(Zr, dr)
        }
        Rr((mr = mr.apply(rr, Wr || [])).next())
      }))
    }

    function dr(rr, Wr) {
      var or, mr, xr, Vr, Zr = {
        label: 0,
        sent: function() {
          if (1 & xr[0]) throw xr[1];
          return xr[1]
        },
        trys: [],
        ops: []
      };
      return Vr = {
        next: dr(0),
        throw: dr(1),
        return: dr(2)
      }, "function" === typeof Symbol && (Vr[Symbol.iterator] = function() {
        return this
      }), Vr;

      function dr(dr) {
        return function(Rr) {
          return function(dr) {
            if (or) throw new TypeError("Generator is already executing.");
            for (; Vr && (Vr = 0, dr[0] && (Zr = 0)), Zr;) try {
              if (or = 1, mr && (xr = 2 & dr[0] ? mr.return : dr[0] ? mr.throw || ((xr = mr.return) && xr.call(mr), 0) : mr.next) && !(xr = xr.call(mr, dr[1])).done) return xr;
              switch (mr = 0, xr && (dr = [2 & dr[0], xr.value]), dr[0]) {
                case 0:
                case 1:
                  xr = dr;
                  break;
                case 4:
                  return Zr.label++, {
                    value: dr[1],
                    done: !1
                  };
                case 5:
                  Zr.label++, mr = dr[1], dr = [0];
                  continue;
                case 7:
                  dr = Zr.ops.pop(), Zr.trys.pop();
                  continue;
                default:
                  if (!(xr = (xr = Zr.trys).length > 0 && xr[xr.length - 1]) && (6 === dr[0] || 2 === dr[0])) {
                    Zr = 0;
                    continue
                  }
                  if (3 === dr[0] && (!xr || dr[1] > xr[0] && dr[1] < xr[3])) {
                    Zr.label = dr[1];
                    break
                  }
                  if (6 === dr[0] && Zr.label < xr[1]) {
                    Zr.label = xr[1], xr = dr;
                    break
                  }
                  if (xr && Zr.label < xr[2]) {
                    Zr.label = xr[2], Zr.ops.push(dr);
                    break
                  }
                  xr[2] && Zr.ops.pop(), Zr.trys.pop();
                  continue
              }
              dr = Wr.call(rr, Zr)
            } catch (Rr) {
              dr = [6, Rr], mr = 0
            } finally {
              or = xr = 0
            }
            if (5 & dr[0]) throw dr[1];
            return {
              value: dr[0] ? dr[1] : void 0,
              done: !0
            }
          }([dr, Rr])
        }
      }
    }
    Object.create;

    function Rr(rr, Wr) {
      var or = "function" === typeof Symbol && rr[Symbol.iterator];
      if (!or) return rr;
      var mr, xr, Vr = or.call(rr),
        Zr = [];
      try {
        for (;
          (void 0 === Wr || Wr-- > 0) && !(mr = Vr.next()).done;) Zr.push(mr.value)
      } catch (dr) {
        xr = {
          error: dr
        }
      } finally {
        try {
          mr && !mr.done && (or = Vr.return) && or.call(Vr)
        } finally {
          if (xr) throw xr.error
        }
      }
      return Zr
    }

    function gr(rr, Wr, or) {
      if (or || 2 === arguments.length)
        for (var mr, xr = 0, Vr = Wr.length; xr < Vr; xr++) !mr && xr in Wr || (mr || (mr = Array.prototype.slice.call(Wr, 0, xr)), mr[xr] = Wr[xr]);
      return rr.concat(mr || Array.prototype.slice.call(Wr))
    }
    Object.create;
    "function" === typeof SuppressedError && SuppressedError;
    var Xr = new Map([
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
      ["LZ", "application/vnd.ms-outlook"]
    ]);

    function nr(rr, Wr) {
      var or = function(rr) {
        var Wr = rr.name;
        if (Wr && -1 !== Wr.lastIndexOf(".") && !rr.type) {
          var or = Wr.split(".").pop().toLowerCase(),
            mr = Xr.get(or);
          mr && Object.defineProperty(rr, "type", {
            value: mr,
            writable: !1,
            configurable: !1,
            enumerable: !0
          })
        }
        return rr
      }(rr);
      if ("string" !== typeof or.path) {
        var mr = rr.webkitRelativePath;
        Object.defineProperty(or, "path", {
          value: "string" === typeof Wr ? Wr : "string" === typeof mr && mr.length > 0 ? mr : rr.name,
          writable: !1,
          configurable: !1,
          enumerable: !0
        })
      }
      return or
    }
    var Sr = [".DS_Store", "Thumbs.db"];

    function Er(rr) {
      return "object" === typeof rr && null !== rr
    }

    function Br(rr) {
      return Dr(rr.target.files).map((function(rr) {
        return nr(rr)
      }))
    }

    function Nr(rr) {
      return Zr(this, void 0, void 0, (function() {
        return dr(this, (function(Wr) {
          switch (Wr.label) {
            case 0:
              return [4, Promise.all(rr.map((function(rr) {
                return rr.getFile()
              })))];
            case 1:
              return [2, Wr.sent().map((function(rr) {
                return nr(rr)
              }))]
          }
        }))
      }))
    }

    function Ur(rr, Wr) {
      return Zr(this, void 0, void 0, (function() {
        var or;
        return dr(this, (function(mr) {
          switch (mr.label) {
            case 0:
              return rr.items ? (or = Dr(rr.items).filter((function(rr) {
                return "file" === rr.kind
              })), "drop" !== Wr ? [2, or] : [4, Promise.all(or.map(pr))]) : [3, 2];
            case 1:
              return [2, zr(Kr(mr.sent()))];
            case 2:
              return [2, zr(Dr(rr.files).map((function(rr) {
                return nr(rr)
              })))]
          }
        }))
      }))
    }

    function zr(rr) {
      return rr.filter((function(rr) {
        return -1 === Sr.indexOf(rr.name)
      }))
    }

    function Dr(rr) {
      if (null === rr) return [];
      for (var Wr = [], or = 0; or < rr.length; or++) {
        var mr = rr[or];
        Wr.push(mr)
      }
      return Wr
    }

    function pr(rr) {
      if ("function" !== typeof rr.webkitGetAsEntry) return Lr(rr);
      var Wr = rr.webkitGetAsEntry();
      return Wr && Wr.isDirectory ? Qr(Wr) : Lr(rr)
    }

    function Kr(rr) {
      return rr.reduce((function(rr, Wr) {
        return gr(gr([], Rr(rr), !1), Rr(Array.isArray(Wr) ? Kr(Wr) : [Wr]), !1)
      }), [])
    }

    function Lr(rr) {
      var Wr = rr.getAsFile();
      if (!Wr) return Promise.reject("".concat(rr, " is not a File"));
      var or = nr(Wr);
      return Promise.resolve(or)
    }

    function lr(rr) {
      return Zr(this, void 0, void 0, (function() {
        return dr(this, (function(Wr) {
          return [2, rr.isDirectory ? Qr(rr) : Fr(rr)]
        }))
      }))
    }

    function Qr(rr) {
      var Wr = rr.createReader();
      return new Promise((function(rr, or) {
        var mr = [];
        ! function xr() {
          var Vr = this;
          Wr.readEntries((function(Wr) {
            return Zr(Vr, void 0, void 0, (function() {
              var Vr, Zr, Rr;
              return dr(this, (function(dr) {
                switch (dr.label) {
                  case 0:
                    if (Wr.length) return [3, 5];
                    dr.label = 1;
                  case 1:
                    return dr.trys.push([1, 3, , 4]), [4, Promise.all(mr)];
                  case 2:
                    return Vr = dr.sent(), rr(Vr), [3, 4];
                  case 3:
                    return Zr = dr.sent(), or(Zr), [3, 4];
                  case 4:
                    return [3, 6];
                  case 5:
                    Rr = Promise.all(Wr.map(lr)), mr.push(Rr), xr(), dr.label = 6;
                  case 6:
                    return [2]
                }
              }))
            }))
          }), (function(rr) {
            or(rr)
          }))
        }()
      }))
    }

    function Fr(rr) {
      return Zr(this, void 0, void 0, (function() {
        return dr(this, (function(Wr) {
          return [2, new Promise((function(Wr, or) {
            rr.file((function(or) {
              var mr = nr(or, rr.fullPath);
              Wr(mr)
            }), (function(rr) {
              or(rr)
            }))
          }))]
        }))
      }))
    }
    var ar = or(7188);

    function Cr(rr) {
      return function(rr) {
        if (Array.isArray(rr)) return hr(rr)
      }(rr) || function(rr) {
        if ("undefined" !== typeof Symbol && null != rr[Symbol.iterator] || null != rr["@@iterator"]) return Array.from(rr)
      }(rr) || kr(rr) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Ar(rr, Wr) {
      var or = Object.keys(rr);
      if (Object.getOwnPropertySymbols) {
        var mr = Object.getOwnPropertySymbols(rr);
        Wr && (mr = mr.filter((function(Wr) {
          return Object.getOwnPropertyDescriptor(rr, Wr).enumerable
        }))), or.push.apply(or, mr)
      }
      return or
    }

    function fr(rr) {
      for (var Wr = 1; Wr < arguments.length; Wr++) {
        var or = null != arguments[Wr] ? arguments[Wr] : {};
        Wr % 2 ? Ar(Object(or), !0).forEach((function(Wr) {
          wr(rr, Wr, or[Wr])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(rr, Object.getOwnPropertyDescriptors(or)) : Ar(Object(or)).forEach((function(Wr) {
          Object.defineProperty(rr, Wr, Object.getOwnPropertyDescriptor(or, Wr))
        }))
      }
      return rr
    }

    function wr(rr, Wr, or) {
      return Wr in rr ? Object.defineProperty(rr, Wr, {
        value: or,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : rr[Wr] = or, rr
    }

    function Or(rr, Wr) {
      return function(rr) {
        if (Array.isArray(rr)) return rr
      }(rr) || function(rr, Wr) {
        var or = null == rr ? null : "undefined" !== typeof Symbol && rr[Symbol.iterator] || rr["@@iterator"];
        if (null == or) return;
        var mr, xr, Vr = [],
          Zr = !0,
          dr = !1;
        try {
          for (or = or.call(rr); !(Zr = (mr = or.next()).done) && (Vr.push(mr.value), !Wr || Vr.length !== Wr); Zr = !0);
        } catch (Rr) {
          dr = !0, xr = Rr
        } finally {
          try {
            Zr || null == or.return || or.return()
          } finally {
            if (dr) throw xr
          }
        }
        return Vr
      }(rr, Wr) || kr(rr, Wr) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function kr(rr, Wr) {
      if (rr) {
        if ("string" === typeof rr) return hr(rr, Wr);
        var or = Object.prototype.toString.call(rr).slice(8, -1);
        return "Object" === or && rr.constructor && (or = rr.constructor.name), "Map" === or || "Set" === or ? Array.from(rr) : "Arguments" === or || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(or) ? hr(rr, Wr) : void 0
      }
    }

    function hr(rr, Wr) {
      (null == Wr || Wr > rr.length) && (Wr = rr.length);
      for (var or = 0, mr = new Array(Wr); or < Wr; or++) mr[or] = rr[or];
      return mr
    }
    var cr = "file-invalid-type",
      br = "file-too-large",
      Gr = "file-too-small",
      tr = "too-many-files",
      er = function(rr) {
        rr = Array.isArray(rr) && 1 === rr.length ? rr[0] : rr;
        var Wr = Array.isArray(rr) ? "one of ".concat(rr.join(", ")) : rr;
        return {
          code: cr,
          message: "File type must be ".concat(Wr)
        }
      },
      Ir = function(rr) {
        return {
          code: br,
          message: "File is larger than ".concat(rr, " ").concat(1 === rr ? "byte" : "bytes")
        }
      },
      vr = function(rr) {
        return {
          code: Gr,
          message: "File is smaller than ".concat(rr, " ").concat(1 === rr ? "byte" : "bytes")
        }
      },
      Mr = {
        code: tr,
        message: "Too many files"
      };

    function Jr(rr, Wr) {
      var or = "application/x-moz-file" === rr.type || (0, ar.d)(rr, Wr);
      return [or, or ? null : er(Wr)]
    }

    function qr(rr, Wr, or) {
      if (Hr(rr.size))
        if (Hr(Wr) && Hr(or)) {
          if (rr.size > or) return [!1, Ir(or)];
          if (rr.size < Wr) return [!1, vr(Wr)]
        } else {
          if (Hr(Wr) && rr.size < Wr) return [!1, vr(Wr)];
          if (Hr(or) && rr.size > or) return [!1, Ir(or)]
        } return [!0, null]
    }

    function Hr(rr) {
      return void 0 !== rr && null !== rr
    }

    function ur(rr) {
      return "function" === typeof rr.isPropagationStopped ? rr.isPropagationStopped() : "undefined" !== typeof rr.cancelBubble && rr.cancelBubble
    }

    function Tr(rr) {
      return rr.dataTransfer ? Array.prototype.some.call(rr.dataTransfer.types, (function(rr) {
        return "Files" === rr || "application/x-moz-file" === rr
      })) : !!rr.target && !!rr.target.files
    }

    function Yr(rr) {
      rr.preventDefault()
    }

    function sr() {
      for (var rr = arguments.length, Wr = new Array(rr), or = 0; or < rr; or++) Wr[or] = arguments[or];
      return function(rr) {
        for (var or = arguments.length, mr = new Array(or > 1 ? or - 1 : 0), xr = 1; xr < or; xr++) mr[xr - 1] = arguments[xr];
        return Wr.some((function(Wr) {
          return !ur(rr) && Wr && Wr.apply(void 0, [rr].concat(mr)), ur(rr)
        }))
      }
    }

    function yr(rr) {
      return "audio/*" === rr || "video/*" === rr || "image/*" === rr || "text/*" === rr || /\w+\/[-+.\w]+/g.test(rr)
    }

    function ir(rr) {
      return /^.*\.[\w]+$/.test(rr)
    }
    var Pr = ["children"],
      jr = ["open"],
      rW = ["refKey", "role", "onKeyDown", "onFocus", "onBlur", "onClick", "onDragEnter", "onDragOver", "onDragLeave", "onDrop"],
      WW = ["refKey", "onChange", "onClick"];

    function oW(rr) {
      return function(rr) {
        if (Array.isArray(rr)) return VW(rr)
      }(rr) || function(rr) {
        if ("undefined" !== typeof Symbol && null != rr[Symbol.iterator] || null != rr["@@iterator"]) return Array.from(rr)
      }(rr) || xW(rr) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function mW(rr, Wr) {
      return function(rr) {
        if (Array.isArray(rr)) return rr
      }(rr) || function(rr, Wr) {
        var or = null == rr ? null : "undefined" !== typeof Symbol && rr[Symbol.iterator] || rr["@@iterator"];
        if (null == or) return;
        var mr, xr, Vr = [],
          Zr = !0,
          dr = !1;
        try {
          for (or = or.call(rr); !(Zr = (mr = or.next()).done) && (Vr.push(mr.value), !Wr || Vr.length !== Wr); Zr = !0);
        } catch (Rr) {
          dr = !0, xr = Rr
        } finally {
          try {
            Zr || null == or.return || or.return()
          } finally {
            if (dr) throw xr
          }
        }
        return Vr
      }(rr, Wr) || xW(rr, Wr) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function xW(rr, Wr) {
      if (rr) {
        if ("string" === typeof rr) return VW(rr, Wr);
        var or = Object.prototype.toString.call(rr).slice(8, -1);
        return "Object" === or && rr.constructor && (or = rr.constructor.name), "Map" === or || "Set" === or ? Array.from(rr) : "Arguments" === or || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(or) ? VW(rr, Wr) : void 0
      }
    }

    function VW(rr, Wr) {
      (null == Wr || Wr > rr.length) && (Wr = rr.length);
      for (var or = 0, mr = new Array(Wr); or < Wr; or++) mr[or] = rr[or];
      return mr
    }

    function ZW(rr, Wr) {
      var or = Object.keys(rr);
      if (Object.getOwnPropertySymbols) {
        var mr = Object.getOwnPropertySymbols(rr);
        Wr && (mr = mr.filter((function(Wr) {
          return Object.getOwnPropertyDescriptor(rr, Wr).enumerable
        }))), or.push.apply(or, mr)
      }
      return or
    }

    function dW(rr) {
      for (var Wr = 1; Wr < arguments.length; Wr++) {
        var or = null != arguments[Wr] ? arguments[Wr] : {};
        Wr % 2 ? ZW(Object(or), !0).forEach((function(Wr) {
          RW(rr, Wr, or[Wr])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(rr, Object.getOwnPropertyDescriptors(or)) : ZW(Object(or)).forEach((function(Wr) {
          Object.defineProperty(rr, Wr, Object.getOwnPropertyDescriptor(or, Wr))
        }))
      }
      return rr
    }

    function RW(rr, Wr, or) {
      return Wr in rr ? Object.defineProperty(rr, Wr, {
        value: or,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : rr[Wr] = or, rr
    }

    function gW(rr, Wr) {
      if (null == rr) return {};
      var or, mr, xr = function(rr, Wr) {
        if (null == rr) return {};
        var or, mr, xr = {},
          Vr = Object.keys(rr);
        for (mr = 0; mr < Vr.length; mr++) or = Vr[mr], Wr.indexOf(or) >= 0 || (xr[or] = rr[or]);
        return xr
      }(rr, Wr);
      if (Object.getOwnPropertySymbols) {
        var Vr = Object.getOwnPropertySymbols(rr);
        for (mr = 0; mr < Vr.length; mr++) or = Vr[mr], Wr.indexOf(or) >= 0 || Object.prototype.propertyIsEnumerable.call(rr, or) && (xr[or] = rr[or])
      }
      return xr
    }
    var XW = (0, mr.forwardRef)((function(rr, Wr) {
      var or = rr.children,
        xr = EW(gW(rr, Pr)),
        Vr = xr.open,
        Zr = gW(xr, jr);
      return (0, mr.useImperativeHandle)(Wr, (function() {
        return {
          open: Vr
        }
      }), [Vr]), mr.createElement(mr.Fragment, null, or(dW(dW({}, Zr), {}, {
        open: Vr
      })))
    }));
    XW.displayName = "Dropzone";
    var nW = {
      disabled: !1,
      getFilesFromEvent: function(rr) {
        return Zr(this, void 0, void 0, (function() {
          return dr(this, (function(Wr) {
            return Er(rr) && Er(rr.dataTransfer) ? [2, Ur(rr.dataTransfer, rr.type)] : function(rr) {
              return Er(rr) && Er(rr.target)
            }(rr) ? [2, Br(rr)] : Array.isArray(rr) && rr.every((function(rr) {
              return "getFile" in rr && "function" === typeof rr.getFile
            })) ? [2, Nr(rr)] : [2, []]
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
    XW.defaultProps = nW, XW.propTypes = {
      children: Vr().func,
      accept: Vr().objectOf(Vr().arrayOf(Vr().string)),
      multiple: Vr().bool,
      preventDropOnDocument: Vr().bool,
      noClick: Vr().bool,
      noKeyboard: Vr().bool,
      noDrag: Vr().bool,
      noDragEventsBubbling: Vr().bool,
      minSize: Vr().number,
      maxSize: Vr().number,
      maxFiles: Vr().number,
      disabled: Vr().bool,
      getFilesFromEvent: Vr().func,
      onFileDialogCancel: Vr().func,
      onFileDialogOpen: Vr().func,
      useFsAccessApi: Vr().bool,
      autoFocus: Vr().bool,
      onDragEnter: Vr().func,
      onDragLeave: Vr().func,
      onDragOver: Vr().func,
      onDrop: Vr().func,
      onDropAccepted: Vr().func,
      onDropRejected: Vr().func,
      onError: Vr().func,
      validator: Vr().func
    };
    var SW = {
      YC: !1,
      isFileDialogActive: !1,
      isDragActive: !1,
      isDragAccept: !1,
      isDragReject: !1,
      acceptedFiles: [],
      fileRejections: []
    };

    function EW() {
      var rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        Wr = dW(dW({}, nW), rr),
        or = Wr.accept,
        xr = Wr.disabled,
        Vr = Wr.getFilesFromEvent,
        Zr = Wr.maxSize,
        dr = Wr.minSize,
        Rr = Wr.multiple,
        gr = Wr.maxFiles,
        Xr = Wr.onDragEnter,
        nr = Wr.onDragLeave,
        Sr = Wr.onDragOver,
        Er = Wr.onDrop,
        Br = Wr.onDropAccepted,
        Nr = Wr.onDropRejected,
        Ur = Wr.onFileDialogCancel,
        zr = Wr.onFileDialogOpen,
        Dr = Wr.useFsAccessApi,
        pr = Wr.autoFocus,
        Kr = Wr.preventDropOnDocument,
        Lr = Wr.noClick,
        lr = Wr.noKeyboard,
        Qr = Wr.noDrag,
        Fr = Wr.noDragEventsBubbling,
        ar = Wr.onError,
        Ar = Wr.validator,
        kr = (0, mr.useMemo)((function() {
          return function(rr) {
            if (Hr(rr)) return Object.entries(rr).reduce((function(rr, Wr) {
              var or = Or(Wr, 2),
                mr = or[0],
                xr = or[1];
              return [].concat(Cr(rr), [mr], Cr(xr))
            }), []).filter((function(rr) {
              return yr(rr) || ir(rr)
            })).join(",")
          }(or)
        }), [or]),
        hr = (0, mr.useMemo)((function() {
          return function(rr) {
            return Hr(rr) ? [{
              description: "Files",
              accept: Object.entries(rr).filter((function(rr) {
                var Wr = Or(rr, 2),
                  or = Wr[0],
                  mr = Wr[1],
                  xr = !0;
                return yr(or) || (console.warn('Skipped "'.concat(or, '" because it is not a valid MIME type. Check https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types/Common_types for a list of valid MIME types.')), xr = !1), Array.isArray(mr) && mr.every(ir) || (console.warn('Skipped "'.concat(or, '" because an invalid file extension was provided.')), xr = !1), xr
              })).reduce((function(rr, Wr) {
                var or = Or(Wr, 2),
                  mr = or[0],
                  xr = or[1];
                return fr(fr({}, rr), {}, wr({}, mr, xr))
              }), {})
            }] : rr
          }(or)
        }), [or]),
        cr = (0, mr.useMemo)((function() {
          return "function" === typeof zr ? zr : NW
        }), [zr]),
        br = (0, mr.useMemo)((function() {
          return "function" === typeof Ur ? Ur : NW
        }), [Ur]),
        Gr = (0, mr.useRef)(null),
        tr = (0, mr.useRef)(null),
        er = mW((0, mr.useReducer)(BW, SW), 2),
        Ir = er[0],
        vr = er[1],
        Pr = Ir.YC,
        jr = Ir.isFileDialogActive,
        xW = (0, mr.useRef)("undefined" !== typeof window && window.isSecureContext && Dr && "showOpenFilePicker" in window),
        VW = function() {
          !xW.current && jr && setTimeout((function() {
            tr.current && (tr.current.files.length || (vr({
              type: "closeDialog"
            }), br()))
          }), 300)
        };
      (0, mr.useEffect)((function() {
        return window.addEventListener("focus", VW, !1),
          function() {
            window.removeEventListener("focus", VW, !1)
          }
      }), [tr, jr, br, xW]);
      var ZW = (0, mr.useRef)([]),
        XW = function(rr) {
          Gr.current && Gr.current.contains(rr.target) || (rr.preventDefault(), ZW.current = [])
        };
      (0, mr.useEffect)((function() {
        return Kr && (document.addEventListener("dragover", Yr, !1), document.addEventListener("drop", XW, !1)),
          function() {
            Kr && (document.removeEventListener("dragover", Yr), document.removeEventListener("drop", XW))
          }
      }), [Gr, Kr]), (0, mr.useEffect)((function() {
        return !xr && pr && Gr.current && Gr.current.focus(),
          function() {}
      }), [Gr, pr, xr]);
      var EW = (0, mr.useCallback)((function(rr) {
          ar ? ar(rr) : console.error(rr)
        }), [ar]),
        UW = (0, mr.useCallback)((function(rr) {
          rr.preventDefault(), rr.persist(), wW(rr), ZW.current = [].concat(oW(ZW.current), [rr.target]), Tr(rr) && Promise.resolve(Vr(rr)).then((function(Wr) {
            if (!ur(rr) || Fr) {
              var or = Wr.length,
                mr = or > 0 && function(rr) {
                  var Wr = rr.files,
                    or = rr.accept,
                    mr = rr.minSize,
                    xr = rr.maxSize,
                    Vr = rr.multiple,
                    Zr = rr.maxFiles,
                    dr = rr.validator;
                  return !(!Vr && Wr.length > 1 || Vr && Zr >= 1 && Wr.length > Zr) && Wr.every((function(rr) {
                    var Wr = Or(Jr(rr, or), 1)[0],
                      Vr = Or(qr(rr, mr, xr), 1)[0],
                      Zr = dr ? dr(rr) : null;
                    return Wr && Vr && !Zr
                  }))
                }({
                  files: Wr,
                  accept: kr,
                  minSize: dr,
                  maxSize: Zr,
                  multiple: Rr,
                  maxFiles: gr,
                  validator: Ar
                });
              vr({
                isDragAccept: mr,
                isDragReject: or > 0 && !mr,
                isDragActive: !0,
                type: "setDraggedFiles"
              }), Xr && Xr(rr)
            }
          })).catch((function(rr) {
            return EW(rr)
          }))
        }), [Vr, Xr, EW, Fr, kr, dr, Zr, Rr, gr, Ar]),
        zW = (0, mr.useCallback)((function(rr) {
          rr.preventDefault(), rr.persist(), wW(rr);
          var Wr = Tr(rr);
          if (Wr && rr.dataTransfer) try {
            rr.dataTransfer.dropEffect = "copy"
          } catch (or) {}
          return Wr && Sr && Sr(rr), !1
        }), [Sr, Fr]),
        DW = (0, mr.useCallback)((function(rr) {
          rr.preventDefault(), rr.persist(), wW(rr);
          var Wr = ZW.current.filter((function(rr) {
              return Gr.current && Gr.current.contains(rr)
            })),
            or = Wr.indexOf(rr.target); - 1 !== or && Wr.splice(or, 1), ZW.current = Wr, Wr.length > 0 || (vr({
            type: "setDraggedFiles",
            isDragActive: !1,
            isDragAccept: !1,
            isDragReject: !1
          }), Tr(rr) && nr && nr(rr))
        }), [Gr, nr, Fr]),
        pW = (0, mr.useCallback)((function(rr, Wr) {
          var or = [],
            mr = [];
          rr.forEach((function(rr) {
            var Wr = mW(Jr(rr, kr), 2),
              xr = Wr[0],
              Vr = Wr[1],
              Rr = mW(qr(rr, dr, Zr), 2),
              gr = Rr[0],
              Xr = Rr[1],
              nr = Ar ? Ar(rr) : null;
            if (xr && gr && !nr) or.push(rr);
            else {
              var Sr = [Vr, Xr];
              nr && (Sr = Sr.concat(nr)), mr.push({
                file: rr,
                errors: Sr.filter((function(rr) {
                  return rr
                }))
              })
            }
          })), (!Rr && or.length > 1 || Rr && gr >= 1 && or.length > gr) && (or.forEach((function(rr) {
            mr.push({
              file: rr,
              errors: [Mr]
            })
          })), or.splice(0)), vr({
            acceptedFiles: or,
            fileRejections: mr,
            type: "setFiles"
          }), Er && Er(or, mr, Wr), mr.length > 0 && Nr && Nr(mr, Wr), or.length > 0 && Br && Br(or, Wr)
        }), [vr, Rr, kr, dr, Zr, gr, Er, Br, Nr, Ar]),
        KW = (0, mr.useCallback)((function(rr) {
          rr.preventDefault(), rr.persist(), wW(rr), ZW.current = [], Tr(rr) && Promise.resolve(Vr(rr)).then((function(Wr) {
            ur(rr) && !Fr || pW(Wr, rr)
          })).catch((function(rr) {
            return EW(rr)
          })), vr({
            type: "reset"
          })
        }), [Vr, pW, EW, Fr]),
        LW = (0, mr.useCallback)((function() {
          if (xW.current) {
            vr({
              type: "openDialog"
            }), cr();
            var rr = {
              multiple: Rr,
              types: hr
            };
            window.showOpenFilePicker(rr).then((function(rr) {
              return Vr(rr)
            })).then((function(rr) {
              pW(rr, null), vr({
                type: "closeDialog"
              })
            })).catch((function(rr) {
              var Wr;
              (Wr = rr) instanceof DOMException && ("AbortError" === Wr.name || Wr.code === Wr.ABORT_ERR) ? (br(rr), vr({
                type: "closeDialog"
              })) : ! function(rr) {
                return rr instanceof DOMException && ("SecurityError" === rr.name || rr.code === rr.SECURITY_ERR)
              }(rr) ? EW(rr) : (xW.current = !1, tr.current ? (tr.current.value = null, tr.current.click()) : EW(new Error("Cannot open the file picker because the https://developer.mozilla.org/en-US/docs/Web/API/File_System_Access_API is not supported and no <input> was provided.")))
            }))
          } else tr.current && (vr({
            type: "openDialog"
          }), cr(), tr.current.value = null, tr.current.click())
        }), [vr, cr, br, Dr, pW, EW, hr, Rr]),
        lW = (0, mr.useCallback)((function(rr) {
          Gr.current && Gr.current.isEqualNode(rr.target) && (" " !== rr.key && "Enter" !== rr.key && 32 !== rr.keyCode && 13 !== rr.keyCode || (rr.preventDefault(), LW()))
        }), [Gr, LW]),
        QW = (0, mr.useCallback)((function() {
          vr({
            type: "focus"
          })
        }), []),
        FW = (0, mr.useCallback)((function() {
          vr({
            type: "blur"
          })
        }), []),
        aW = (0, mr.useCallback)((function() {
          Lr || (! function() {
            var rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window.navigator.userAgent;
            return function(rr) {
              return -1 !== rr.indexOf("MSIE") || -1 !== rr.indexOf("Trident/")
            }(rr) || function(rr) {
              return -1 !== rr.indexOf("Edge/")
            }(rr)
          }() ? LW() : setTimeout(LW, 0))
        }), [Lr, LW]),
        CW = function(rr) {
          return xr ? null : rr
        },
        AW = function(rr) {
          return lr ? null : CW(rr)
        },
        fW = function(rr) {
          return Qr ? null : CW(rr)
        },
        wW = function(rr) {
          Fr && rr.stopPropagation()
        },
        OW = (0, mr.useMemo)((function() {
          return function() {
            var rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
              Wr = rr.refKey,
              or = void 0 === Wr ? "ref" : Wr,
              mr = rr.role,
              Vr = rr.onKeyDown,
              Zr = rr.onFocus,
              dr = rr.onBlur,
              Rr = rr.onClick,
              gr = rr.onDragEnter,
              Xr = rr.onDragOver,
              nr = rr.onDragLeave,
              Sr = rr.onDrop,
              Er = gW(rr, rW);
            return dW(dW(RW({
              onKeyDown: AW(sr(Vr, lW)),
              onFocus: AW(sr(Zr, QW)),
              onBlur: AW(sr(dr, FW)),
              onClick: CW(sr(Rr, aW)),
              onDragEnter: fW(sr(gr, UW)),
              onDragOver: fW(sr(Xr, zW)),
              onDragLeave: fW(sr(nr, DW)),
              onDrop: fW(sr(Sr, KW)),
              role: "string" === typeof mr && "" !== mr ? mr : "presentation"
            }, or, Gr), xr || lr ? {} : {
              tabIndex: 0
            }), Er)
          }
        }), [Gr, lW, QW, FW, aW, UW, zW, DW, KW, lr, Qr, xr]),
        kW = (0, mr.useCallback)((function(rr) {
          rr.stopPropagation()
        }), []),
        hW = (0, mr.useMemo)((function() {
          return function() {
            var rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
              Wr = rr.refKey,
              or = void 0 === Wr ? "ref" : Wr,
              mr = rr.onChange,
              xr = rr.onClick,
              Vr = gW(rr, WW);
            return dW(dW({}, RW({
              accept: kr,
              multiple: Rr,
              type: "file",
              style: {
                display: "none"
              },
              onChange: CW(sr(mr, KW)),
              onClick: CW(sr(xr, kW)),
              tabIndex: -1
            }, or, tr)), Vr)
          }
        }), [tr, or, Rr, KW, xr]);
      return dW(dW({}, Ir), {}, {
        YC: Pr && !xr,
        getRootProps: OW,
        getInputProps: hW,
        rootRef: Gr,
        inputRef: tr,
        open: CW(LW)
      })
    }

    function BW(rr, Wr) {
      switch (Wr.type) {
        case "focus":
          return dW(dW({}, rr), {}, {
            YC: !0
          });
        case "blur":
          return dW(dW({}, rr), {}, {
            YC: !1
          });
        case "openDialog":
          return dW(dW({}, SW), {}, {
            isFileDialogActive: !0
          });
        case "closeDialog":
          return dW(dW({}, rr), {}, {
            isFileDialogActive: !1
          });
        case "setDraggedFiles":
          return dW(dW({}, rr), {}, {
            isDragActive: Wr.isDragActive,
            isDragAccept: Wr.isDragAccept,
            isDragReject: Wr.isDragReject
          });
        case "setFiles":
          return dW(dW({}, rr), {}, {
            acceptedFiles: Wr.acceptedFiles,
            fileRejections: Wr.fileRejections
          });
        case "reset":
          return dW({}, SW);
        default:
          return rr
      }
    }

    function NW() {}
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);