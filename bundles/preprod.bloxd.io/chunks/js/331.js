export const id = 331;
export const ids = [331];
export const modules = {
  53501: (xx, Ex, Hx) => {
    function Kx() {
      return Kx = Object.assign ? Object.assign.bind() : function(xx) {
        for (var Ex = 1; Ex < arguments.length; Ex++) {
          var Hx = arguments[Ex];
          for (var Kx in Hx)({}).hasOwnProperty.call(Hx, Kx) && (xx[Kx] = Hx[Kx])
        }
        return xx
      }, Kx.apply(null, arguments)
    }
    Hx.d(Ex, {
      b: () => hx,
      e: () => ox
    });
    var rx = !1;
    try {
      rx = "undefined" !== typeof localStorage
    } catch (Zx) {}
    var vx = "undefined" !== typeof process,
      Bx = rx && "function" === typeof localStorage.getItem && localStorage.getItem("DEBUG") || vx && {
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

    function ox(xx, Ex, Hx, rx, vx) {
      void 0 === rx && (rx = {});
      var Bx = Kx({}, Tx(Hx), rx),
        ox = function(xx, Ex, Hx, rx, vx) {
          var Bx = [].concat(Ex),
            ox = Px(xx, Hx, rx),
            fx = ox.compilerHost,
            cx = ox.updateFile,
            Tx = ox.deleteFile,
            px = new Map,
            hx = 0,
            Zx = Kx({}, fx, {
              getProjectVersion: function() {
                return hx.toString()
              },
              getCompilationSettings: function() {
                return Hx
              },
              getCustomTransformers: function() {
                return vx
              },
              getScriptFileNames: function() {
                return Bx.slice()
              },
              getScriptSnapshot: function(Ex) {
                var Hx = xx.readFile(Ex);
                if (Hx && "string" === typeof Hx) return rx.ScriptSnapshot.fromString(Hx)
              },
              getScriptVersion: function(xx) {
                return px.get(xx) || "0"
              },
              writeFile: xx.writeFile
            }),
            jx = {
              languageServiceHost: Zx,
              updateFile: function(xx) {
                hx++, px.set(xx.fileName, hx.toString()), Bx.includes(xx.fileName) || Bx.push(xx.fileName), cx(xx)
              },
              deleteFile: function(xx) {
                hx++, px.set(xx.fileName, hx.toString());
                var Ex = Bx.indexOf(xx.fileName); - 1 !== Ex && Bx.splice(Ex, 1), Tx(xx)
              }
            };
          return jx
        }(xx, Ex, Bx, Hx, vx),
        fx = ox.languageServiceHost,
        cx = ox.updateFile,
        px = ox.deleteFile,
        hx = Hx.createLanguageService(fx),
        Zx = hx.getCompilerOptionsDiagnostics();
      if (Zx.length) {
        var jx = Px(xx, rx, Hx);
        throw new Error(Hx.formatDiagnostics(Zx, jx.compilerHost))
      }
      return {
        name: "vfs",
        sys: xx,
        languageService: hx,
        getSourceFile: function(xx) {
          var Ex;
          return null == (Ex = hx.getProgram()) ? void 0 : Ex.getSourceFile(xx)
        },
        createFile: function(xx, Ex) {
          cx(Hx.createSourceFile(xx, Ex, Bx.target, !1))
        },
        updateFile: function(xx, Ex, Kx) {
          var rx = hx.getProgram().getSourceFile(xx);
          if (!rx) throw new Error("Did not find a source file for " + xx);
          var vx = rx.text,
            Bx = null != Kx ? Kx : Hx.createTextSpan(0, vx.length),
            ox = vx.slice(0, Bx.start) + Ex + vx.slice(Bx.start + Bx.length),
            fx = Hx.updateSourceFile(rx, ox, {
              span: Bx,
              newLength: Ex.length
            });
          cx(fx)
        },
        deleteFile: function(xx) {
          var Ex = hx.getProgram().getSourceFile(xx);
          Ex && px(Ex)
        }
      }
    }

    function fx(xx) {
      throw new Error("Method '" + xx + "' is not implemented.")
    }

    function cx(xx, Ex) {
      return function() {
        for (var Hx = arguments.length, Kx = new Array(Hx), rx = 0; rx < Hx; rx++) Kx[rx] = arguments[rx];
        var vx = Ex.apply(void 0, Kx),
          ox = "string" === typeof vx ? vx.slice(0, 80) + "..." : vx;
        return Bx.apply(void 0, ["> " + xx].concat(Kx)), Bx("< " + ox), vx
      }
    }
    var Tx = function(xx) {
        return Kx({}, xx.getDefaultCompilerOptions(), {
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
      px = function(xx) {
        return xx.replace("/", "/lib.").toLowerCase()
      };

    function hx(xx) {
      return {
        args: [],
        createDirectory: function() {
          return fx("createDirectory")
        },
        directoryExists: cx("directoryExists", (function(Ex) {
          return Array.from(xx.keys()).some((function(xx) {
            return xx.startsWith(Ex)
          }))
        })),
        exit: function() {
          return fx("exit")
        },
        fileExists: cx("fileExists", (function(Ex) {
          return xx.has(Ex) || xx.has(px(Ex))
        })),
        getCurrentDirectory: function() {
          return "/"
        },
        getDirectories: function() {
          return []
        },
        getExecutingFilePath: function() {
          return fx("getExecutingFilePath")
        },
        readDirectory: cx("readDirectory", (function(Ex) {
          return "/" === Ex ? Array.from(xx.keys()) : []
        })),
        readFile: cx("readFile", (function(Ex) {
          var Hx;
          return null != (Hx = xx.get(Ex)) ? Hx : xx.get(px(Ex))
        })),
        resolvePath: function(xx) {
          return xx
        },
        newLine: "\n",
        useCaseSensitiveFileNames: !0,
        write: function() {
          return fx("write")
        },
        writeFile: function(Ex, Hx) {
          xx.set(Ex, Hx)
        },
        deleteFile: function(Ex) {
          xx.delete(Ex)
        }
      }
    }

    function Px(xx, Ex, Hx) {
      var rx = new Map;
      return {
        compilerHost: Kx({}, xx, {
          getCanonicalFileName: function(xx) {
            return xx
          },
          getDefaultLibFileName: function() {
            return "/" + Hx.getDefaultLibFileName(Ex)
          },
          getNewLine: function() {
            return xx.newLine
          },
          getSourceFile: function(Kx, vx) {
            var Bx, ox;
            return rx.get(Kx) || (ox = Hx.createSourceFile(Kx, xx.readFile(Kx), null != (Bx = null != vx ? vx : Ex.target) ? Bx : Tx(Hx).target, !1), rx.set(ox.fileName, ox), ox)
          },
          useCaseSensitiveFileNames: function() {
            return xx.useCaseSensitiveFileNames
          }
        }),
        updateFile: function(Ex) {
          var Hx = rx.has(Ex.fileName);
          return xx.writeFile(Ex.fileName, Ex.text), rx.set(Ex.fileName, Ex), Hx
        },
        deleteFile: function(Ex) {
          var Hx = rx.has(Ex.fileName);
          return rx.delete(Ex.fileName), xx.deleteFile(Ex.fileName), Hx
        }
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);