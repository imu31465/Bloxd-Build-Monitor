export const id = 621;
export const ids = [621];
export const modules = {
  54783: (xx, Hx, Ox) => {
    function rx() {
      return rx = Object.assign ? Object.assign.bind() : function(xx) {
        for (var Hx = 1; Hx < arguments.length; Hx++) {
          var Ox = arguments[Hx];
          for (var rx in Ox)({}).hasOwnProperty.call(Ox, rx) && (xx[rx] = Ox[rx])
        }
        return xx
      }, rx.apply(null, arguments)
    }
    Ox.d(Hx, {
      b: () => ix,
      d: () => Jx
    });
    var Kx = !1;
    try {
      Kx = "undefined" !== typeof localStorage
    } catch (Ix) {}
    var hx = "undefined" !== typeof process,
      cx = Kx && "function" === typeof localStorage.getItem && localStorage.getItem("DEBUG") || hx && {
        NODE_ENV: "production",
        PUBLIC_URL: "",
        WDS_SOCKET_HOST: void 0,
        WDS_SOCKET_PATH: void 0,
        WDS_SOCKET_PORT: void 0,
        FAST_REFRESH: !0,
        REACT_APP_DEV_URLS: "false"
      }.DEBUG ? console.log : function(xx) {
        return ""
      };

    function Jx(xx, Hx, Ox, Kx, hx) {
      void 0 === Kx && (Kx = {});
      var cx = rx({}, Dx(Ox), Kx),
        Jx = function(xx, Hx, Ox, Kx, hx) {
          var cx = [].concat(Hx),
            Jx = Xx(xx, Ox, Kx),
            tx = Jx.compilerHost,
            Sx = Jx.updateFile,
            Dx = Jx.deleteFile,
            ox = new Map,
            ix = 0,
            Ix = rx({}, tx, {
              getProjectVersion: function() {
                return ix.toString()
              },
              getCompilationSettings: function() {
                return Ox
              },
              getCustomTransformers: function() {
                return hx
              },
              getScriptFileNames: function() {
                return cx.slice()
              },
              getScriptSnapshot: function(Hx) {
                var Ox = xx.readFile(Hx);
                if (Ox && "string" === typeof Ox) return Kx.ScriptSnapshot.fromString(Ox)
              },
              getScriptVersion: function(xx) {
                return ox.get(xx) || "0"
              },
              writeFile: xx.writeFile
            }),
            jx = {
              languageServiceHost: Ix,
              updateFile: function(xx) {
                ix++, ox.set(xx.fileName, ix.toString()), cx.includes(xx.fileName) || cx.push(xx.fileName), Sx(xx)
              },
              deleteFile: function(xx) {
                ix++, ox.set(xx.fileName, ix.toString());
                var Hx = cx.indexOf(xx.fileName); - 1 !== Hx && cx.splice(Hx, 1), Dx(xx)
              }
            };
          return jx
        }(xx, Hx, cx, Ox, hx),
        tx = Jx.languageServiceHost,
        Sx = Jx.updateFile,
        ox = Jx.deleteFile,
        ix = Ox.createLanguageService(tx),
        Ix = ix.getCompilerOptionsDiagnostics();
      if (Ix.length) {
        var jx = Xx(xx, Kx, Ox);
        throw new Error(Ox.formatDiagnostics(Ix, jx.compilerHost))
      }
      return {
        name: "vfs",
        sys: xx,
        languageService: ix,
        getSourceFile: function(xx) {
          var Hx;
          return null == (Hx = ix.getProgram()) ? void 0 : Hx.getSourceFile(xx)
        },
        createFile: function(xx, Hx) {
          Sx(Ox.createSourceFile(xx, Hx, cx.target, !1))
        },
        updateFile: function(xx, Hx, rx) {
          var Kx = ix.getProgram().getSourceFile(xx);
          if (!Kx) throw new Error("Did not find a source file for " + xx);
          var hx = Kx.text,
            cx = null != rx ? rx : Ox.createTextSpan(0, hx.length),
            Jx = hx.slice(0, cx.start) + Hx + hx.slice(cx.start + cx.length),
            tx = Ox.updateSourceFile(Kx, Jx, {
              span: cx,
              newLength: Hx.length
            });
          Sx(tx)
        },
        deleteFile: function(xx) {
          var Hx = ix.getProgram().getSourceFile(xx);
          Hx && ox(Hx)
        }
      }
    }

    function tx(xx) {
      throw new Error("Method '" + xx + "' is not implemented.")
    }

    function Sx(xx, Hx) {
      return function() {
        for (var Ox = arguments.length, rx = new Array(Ox), Kx = 0; Kx < Ox; Kx++) rx[Kx] = arguments[Kx];
        var hx = Hx.apply(void 0, rx),
          Jx = "string" === typeof hx ? hx.slice(0, 80) + "..." : hx;
        return cx.apply(void 0, ["> " + xx].concat(rx)), cx("< " + Jx), hx
      }
    }
    var Dx = function(xx) {
        return rx({}, xx.getDefaultCompilerOptions(), {
          jsx: xx.JsxEmit.React,
          strict: !0,
          esModuleInterop: !0,
          module: xx.ModuleKind.ESNext,
          suppressOutputPathCheck: !0,
          skipLibCheck: !0,
          skipDefaultLibCheck: !0
        }, xx.versionMajorMinor && Number(xx.versionMajorMinor.split(".")[0]) >= 6 ? {
          ignoreDeprecations: "6.0"
        } : {
          moduleResolution: xx.ModuleResolutionKind.NodeJs
        })
      },
      ox = function(xx) {
        return xx.replace("/", "/lib.").toLowerCase()
      };

    function ix(xx) {
      return {
        args: [],
        createDirectory: function() {
          return tx("createDirectory")
        },
        directoryExists: Sx("directoryExists", (function(Hx) {
          return Array.from(xx.keys()).some((function(xx) {
            return xx.startsWith(Hx)
          }))
        })),
        exit: function() {
          return tx("exit")
        },
        fileExists: Sx("fileExists", (function(Hx) {
          return xx.has(Hx) || xx.has(ox(Hx))
        })),
        getCurrentDirectory: function() {
          return "/"
        },
        getDirectories: function() {
          return []
        },
        getExecutingFilePath: function() {
          return tx("getExecutingFilePath")
        },
        readDirectory: Sx("readDirectory", (function(Hx) {
          return "/" === Hx ? Array.from(xx.keys()) : []
        })),
        readFile: Sx("readFile", (function(Hx) {
          var Ox;
          return null != (Ox = xx.get(Hx)) ? Ox : xx.get(ox(Hx))
        })),
        resolvePath: function(xx) {
          return xx
        },
        newLine: "\n",
        useCaseSensitiveFileNames: !0,
        write: function() {
          return tx("write")
        },
        writeFile: function(Hx, Ox) {
          xx.set(Hx, Ox)
        },
        deleteFile: function(Hx) {
          xx.delete(Hx)
        }
      }
    }

    function Xx(xx, Hx, Ox) {
      var Kx = new Map;
      return {
        compilerHost: rx({}, xx, {
          getCanonicalFileName: function(xx) {
            return xx
          },
          getDefaultLibFileName: function() {
            return "/" + Ox.getDefaultLibFileName(Hx)
          },
          getNewLine: function() {
            return xx.newLine
          },
          getSourceFile: function(rx, hx) {
            var cx, Jx;
            return Kx.get(rx) || (Jx = Ox.createSourceFile(rx, xx.readFile(rx), null != (cx = null != hx ? hx : Hx.target) ? cx : Dx(Ox).target, !1), Kx.set(Jx.fileName, Jx), Jx)
          },
          useCaseSensitiveFileNames: function() {
            return xx.useCaseSensitiveFileNames
          }
        }),
        updateFile: function(Hx) {
          var Ox = Kx.has(Hx.fileName);
          return xx.writeFile(Hx.fileName, Hx.text), Kx.set(Hx.fileName, Hx), Ox
        },
        deleteFile: function(Hx) {
          var Ox = Kx.has(Hx.fileName);
          return Kx.delete(Hx.fileName), xx.deleteFile(Hx.fileName), Ox
        }
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);