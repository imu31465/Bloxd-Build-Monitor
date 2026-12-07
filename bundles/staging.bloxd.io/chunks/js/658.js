export const id = 658;
export const ids = [658];
export const modules = {
  56671: (xx, px, gx) => {
    function Zx() {
      return Zx = Object.assign ? Object.assign.bind() : function(xx) {
        for (var px = 1; px < arguments.length; px++) {
          var gx = arguments[px];
          for (var Zx in gx)({}).hasOwnProperty.call(gx, Zx) && (xx[Zx] = gx[Zx])
        }
        return xx
      }, Zx.apply(null, arguments)
    }
    gx.d(px, {
      e: () => ax,
      h: () => Fx
    });
    var Px = !1;
    try {
      Px = "undefined" !== typeof localStorage
    } catch (Nx) {}
    var Ux = "undefined" !== typeof process,
      bx = Px && "function" === typeof localStorage.getItem && localStorage.getItem("DEBUG") || Ux && {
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

    function Fx(xx, px, gx, Px, Ux) {
      void 0 === Px && (Px = {});
      var bx = Zx({}, kx(gx), Px),
        Fx = function(xx, px, gx, Px, Ux) {
          var bx = [].concat(px),
            Fx = wx(xx, gx, Px),
            fx = Fx.compilerHost,
            zx = Fx.updateFile,
            kx = Fx.deleteFile,
            sx = new Map,
            ax = 0,
            Nx = Zx({}, fx, {
              getProjectVersion: function() {
                return ax.toString()
              },
              getCompilationSettings: function() {
                return gx
              },
              getCustomTransformers: function() {
                return Ux
              },
              getScriptFileNames: function() {
                return bx.slice()
              },
              getScriptSnapshot: function(px) {
                var gx = xx.readFile(px);
                if (gx && "string" === typeof gx) return Px.ScriptSnapshot.fromString(gx)
              },
              getScriptVersion: function(xx) {
                return sx.get(xx) || "0"
              },
              writeFile: xx.writeFile
            }),
            lx = {
              languageServiceHost: Nx,
              updateFile: function(xx) {
                ax++, sx.set(xx.fileName, ax.toString()), bx.includes(xx.fileName) || bx.push(xx.fileName), zx(xx)
              },
              deleteFile: function(xx) {
                ax++, sx.set(xx.fileName, ax.toString());
                var px = bx.indexOf(xx.fileName); - 1 !== px && bx.splice(px, 1), kx(xx)
              }
            };
          return lx
        }(xx, px, bx, gx, Ux),
        fx = Fx.languageServiceHost,
        zx = Fx.updateFile,
        sx = Fx.deleteFile,
        ax = gx.createLanguageService(fx),
        Nx = ax.getCompilerOptionsDiagnostics();
      if (Nx.length) {
        var lx = wx(xx, Px, gx);
        throw new Error(gx.formatDiagnostics(Nx, lx.compilerHost))
      }
      return {
        name: "vfs",
        sys: xx,
        languageService: ax,
        getSourceFile: function(xx) {
          var px;
          return null == (px = ax.getProgram()) ? void 0 : px.getSourceFile(xx)
        },
        createFile: function(xx, px) {
          zx(gx.createSourceFile(xx, px, bx.target, !1))
        },
        updateFile: function(xx, px, Zx) {
          var Px = ax.getProgram().getSourceFile(xx);
          if (!Px) throw new Error("Did not find a source file for " + xx);
          var Ux = Px.text,
            bx = null != Zx ? Zx : gx.createTextSpan(0, Ux.length),
            Fx = Ux.slice(0, bx.start) + px + Ux.slice(bx.start + bx.length),
            fx = gx.updateSourceFile(Px, Fx, {
              span: bx,
              newLength: px.length
            });
          zx(fx)
        },
        deleteFile: function(xx) {
          var px = ax.getProgram().getSourceFile(xx);
          px && sx(px)
        }
      }
    }

    function fx(xx) {
      throw new Error("Method '" + xx + "' is not implemented.")
    }

    function zx(xx, px) {
      return function() {
        for (var gx = arguments.length, Zx = new Array(gx), Px = 0; Px < gx; Px++) Zx[Px] = arguments[Px];
        var Ux = px.apply(void 0, Zx),
          Fx = "string" === typeof Ux ? Ux.slice(0, 80) + "..." : Ux;
        return bx.apply(void 0, ["> " + xx].concat(Zx)), bx("< " + Fx), Ux
      }
    }
    var kx = function(xx) {
        return Zx({}, xx.getDefaultCompilerOptions(), {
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
      sx = function(xx) {
        return xx.replace("/", "/lib.").toLowerCase()
      };

    function ax(xx) {
      return {
        args: [],
        createDirectory: function() {
          return fx("createDirectory")
        },
        directoryExists: zx("directoryExists", (function(px) {
          return Array.from(xx.keys()).some((function(xx) {
            return xx.startsWith(px)
          }))
        })),
        exit: function() {
          return fx("exit")
        },
        fileExists: zx("fileExists", (function(px) {
          return xx.has(px) || xx.has(sx(px))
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
        readDirectory: zx("readDirectory", (function(px) {
          return "/" === px ? Array.from(xx.keys()) : []
        })),
        readFile: zx("readFile", (function(px) {
          var gx;
          return null != (gx = xx.get(px)) ? gx : xx.get(sx(px))
        })),
        resolvePath: function(xx) {
          return xx
        },
        newLine: "\n",
        useCaseSensitiveFileNames: !0,
        write: function() {
          return fx("write")
        },
        writeFile: function(px, gx) {
          xx.set(px, gx)
        },
        deleteFile: function(px) {
          xx.delete(px)
        }
      }
    }

    function wx(xx, px, gx) {
      var Px = new Map;
      return {
        compilerHost: Zx({}, xx, {
          getCanonicalFileName: function(xx) {
            return xx
          },
          getDefaultLibFileName: function() {
            return "/" + gx.getDefaultLibFileName(px)
          },
          getNewLine: function() {
            return xx.newLine
          },
          getSourceFile: function(Zx, Ux) {
            var bx, Fx;
            return Px.get(Zx) || (Fx = gx.createSourceFile(Zx, xx.readFile(Zx), null != (bx = null != Ux ? Ux : px.target) ? bx : kx(gx).target, !1), Px.set(Fx.fileName, Fx), Fx)
          },
          useCaseSensitiveFileNames: function() {
            return xx.useCaseSensitiveFileNames
          }
        }),
        updateFile: function(px) {
          var gx = Px.has(px.fileName);
          return xx.writeFile(px.fileName, px.text), Px.set(px.fileName, px), gx
        },
        deleteFile: function(px) {
          var gx = Px.has(px.fileName);
          return Px.delete(px.fileName), xx.deleteFile(px.fileName), gx
        }
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);