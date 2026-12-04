export const id = 219;
export const ids = [219];
export const modules = {
  11235: (FF, cF) => {
    cF.discordURLBuilder = function(FF) {
      var cF;
      const IF = (null === (cF = null === window || void 0 === window ? void 0 : window.location) || void 0 === cF ? void 0 : cF.hostname) || "localhost",
        KF = FF.hostname.split("."),
        sF = !FF.hostname.includes("trycloudflare.com") && !FF.hostname.includes("discordsays.com") && KF.length > 2 ? `/${KF[0]}` : "";
      return FF.pathname.startsWith("/.proxy") ? `${FF.protocol}//${IF}${sF}${FF.pathname}${FF.search}` : `${FF.protocol}//${IF}/.proxy/colyseus${sF}${FF.pathname}${FF.search}`
    }
  },
  11225: (FF, cF, IF) => {
    var KF, sF, AF, uF, iF = IF(11128),
      bF = IF(11230),
      oF = IF(11188);
    KF = new WeakMap, sF = new WeakMap, AF = new WeakMap, uF = new WeakMap, cF.Auth = class {
      constructor(FF) {
        this.http = FF, this.settings = {
          path: "/auth",
          key: "colyseus-auth-token"
        }, KF.set(this, !1), sF.set(this, void 0), AF.set(this, void 0), uF.set(this, oF.createNanoEvents()), bF.getItem(this.settings.key, (FF => this.token = FF))
      }
      set token(FF) {
        this.http.authToken = FF
      }
      get token() {
        return this.http.authToken
      }
      onChange(FF) {
        const cF = iF.__classPrivateFieldGet(this, uF, "f").on("change", FF);
        return iF.__classPrivateFieldGet(this, KF, "f") || iF.__classPrivateFieldSet(this, sF, new Promise(((FF, cF) => {
          this.getUserData().then((FF => {
            this.emitChange(Object.assign(Object.assign({}, FF), {
              token: this.token
            }))
          })).catch((FF => {
            this.emitChange({
              user: null,
              token: void 0
            })
          })).finally((() => {
            FF()
          }))
        })), "f"), iF.__classPrivateFieldSet(this, KF, !0, "f"), cF
      }
      getUserData() {
        return iF.__awaiter(this, void 0, void 0, (function*() {
          if (this.token) return (yield this.http.get(`${this.settings.path}/userdata`)).data;
          throw new Error("missing auth.token")
        }))
      }
      registerWithEmailAndPassword(FF, cF, IF) {
        return iF.__awaiter(this, void 0, void 0, (function*() {
          const KF = (yield this.http.post(`${this.settings.path}/register`, {
            body: {
              email: FF,
              password: cF,
              options: IF
            }
          })).data;
          return this.emitChange(KF), KF
        }))
      }
      signInWithEmailAndPassword(FF, cF) {
        return iF.__awaiter(this, void 0, void 0, (function*() {
          const IF = (yield this.http.post(`${this.settings.path}/login`, {
            body: {
              email: FF,
              password: cF
            }
          })).data;
          return this.emitChange(IF), IF
        }))
      }
      signInAnonymously(FF) {
        return iF.__awaiter(this, void 0, void 0, (function*() {
          const cF = (yield this.http.post(`${this.settings.path}/anonymous`, {
            body: {
              options: FF
            }
          })).data;
          return this.emitChange(cF), cF
        }))
      }
      sendPasswordResetEmail(FF) {
        return iF.__awaiter(this, void 0, void 0, (function*() {
          return (yield this.http.post(`${this.settings.path}/forgot-password`, {
            body: {
              email: FF
            }
          })).data
        }))
      }
      signInWithProvider(FF) {
        return iF.__awaiter(this, arguments, void 0, (function*(FF) {
          let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return new Promise(((IF, KF) => {
            const sF = cF.width || 480,
              uF = cF.height || 768,
              bF = this.token ? `?token=${this.token}` : "",
              oF = `Login with ${FF[0].toUpperCase()+FF.substring(1)}`,
              rF = this.http.client.getHttpEndpoint(`${cF.prefix||`${this.settings.path}/provider`}/${FF}${bF}`),
              GF = screen.width / 2 - sF / 2,
              kF = screen.height / 2 - uF / 2;
            iF.__classPrivateFieldSet(this, AF, window.open(rF, oF, "toolbar=no, location=no, directories=no, status=no, menubar=no, scrollbars=no, resizable=no, copyhistory=no, width=" + sF + ", height=" + uF + ", top=" + kF + ", left=" + GF), "f");
            const QF = FF => {
                void 0 === FF.data.user && void 0 === FF.data.token || (clearInterval(YF), iF.__classPrivateFieldGet(this, AF, "f").close(), iF.__classPrivateFieldSet(this, AF, void 0, "f"), window.removeEventListener("message", QF), void 0 !== FF.data.error ? KF(FF.data.error) : (IF(FF.data), this.emitChange(FF.data)))
              },
              YF = setInterval((() => {
                iF.__classPrivateFieldGet(this, AF, "f") && !iF.__classPrivateFieldGet(this, AF, "f").closed || (iF.__classPrivateFieldSet(this, AF, void 0, "f"), KF("NF"), window.removeEventListener("message", QF))
              }), 200);
            window.addEventListener("message", QF)
          }))
        }))
      }
      signOut() {
        return iF.__awaiter(this, void 0, void 0, (function*() {
          this.emitChange({
            user: null,
            token: null
          })
        }))
      }
      emitChange(FF) {
        void 0 !== FF.token && (this.token = FF.token, null === FF.token ? bF.removeItem(this.settings.key) : bF.setItem(this.settings.key, FF.token)), iF.__classPrivateFieldGet(this, uF, "f").emit("change", FF)
      }
    }
  },
  11124: (FF, cF, IF) => {
    var KF, sF = IF(11128),
      AF = IF(11132),
      uF = IF(11134),
      iF = IF(11216),
      bF = IF(11225),
      oF = IF(11235);
    class rF extends Error {
      constructor(FF, cF) {
        super(FF), this.code = cF, this.name = "MatchMakeError", Object.setPrototypeOf(this, rF.prototype)
      }
    }
    const GF = "undefined" !== typeof window && "undefined" !== typeof(null === (KF = null === window || void 0 === window ? void 0 : window.location) || void 0 === KF ? void 0 : KF.hostname) ? `${window.location.protocol.replace("http","ws")}//${window.location.hostname}${window.location.port&&`:${window.location.port}`}` : "ws://127.0.0.1:2567";
    class kF {
      constructor() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : GF,
          cF = arguments.length > 1 ? arguments[1] : void 0;
        var IF, KF;
        if ("string" === typeof FF) {
          const cF = FF.startsWith("/") ? new URL(FF, GF) : new URL(FF),
            IF = "https:" === cF.protocol || "wss:" === cF.protocol,
            KF = Number(cF.port || (IF ? 443 : 80));
          this.settings = {
            hostname: cF.hostname,
            pathname: cF.pathname,
            port: KF,
            secure: IF,
            searchParams: cF.searchParams.toString() || void 0
          }
        } else void 0 === FF.port && (FF.port = FF.secure ? 443 : 80), void 0 === FF.pathname && (FF.pathname = ""), this.settings = FF;
        this.settings.pathname.endsWith("/") && (this.settings.pathname = this.settings.pathname.slice(0, -1)), this.http = new iF.HTTP(this, (null === cF || void 0 === cF ? void 0 : cF.headers) || {}), this.auth = new bF.Auth(this.http), this.urlBuilder = null === cF || void 0 === cF ? void 0 : cF.urlBuilder, !this.urlBuilder && "undefined" !== typeof window && (null === (KF = null === (IF = null === window || void 0 === window ? void 0 : window.location) || void 0 === IF ? void 0 : IF.hostname) || void 0 === KF ? void 0 : KF.includes("discordsays.com")) && (this.urlBuilder = oF.discordURLBuilder, console.log("Colyseus SDK: Discord Embedded SDK detected. Using custom URL builder."))
      }
      joinOrCreate(FF) {
        return sF.__awaiter(this, arguments, void 0, (function*(FF) {
          let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            IF = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("joinOrCreate", FF, cF, IF)
        }))
      }
      create(FF) {
        return sF.__awaiter(this, arguments, void 0, (function*(FF) {
          let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            IF = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("create", FF, cF, IF)
        }))
      }
      join(FF) {
        return sF.__awaiter(this, arguments, void 0, (function*(FF) {
          let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            IF = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("join", FF, cF, IF)
        }))
      }
      joinById(FF) {
        return sF.__awaiter(this, arguments, void 0, (function*(FF) {
          let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            IF = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("joinById", FF, cF, IF)
        }))
      }
      reconnect(FF, cF) {
        return sF.__awaiter(this, void 0, void 0, (function*() {
          if ("string" === typeof FF && "string" === typeof cF) throw new Error("DEPRECATED: .reconnect() now only accepts 'reconnectionToken' as argument.\nYou can get this token from previously connected `room.reconnectionToken`");
          const [IF, KF] = FF.split(":");
          if (!IF || !KF) throw new Error("Invalid reconnection token format.\nThe format should be roomId:reconnectionToken");
          return yield this.createMatchMakeRequest("reconnect", IF, {
            reconnectionToken: KF
          }, cF)
        }))
      }
      consumeSeatReservation(FF, cF, IF) {
        return sF.__awaiter(this, void 0, void 0, (function*() {
          const KF = this.createRoom(FF.room.name, cF);
          KF.roomId = FF.room.roomId, KF.sessionId = FF.sessionId;
          const uF = {
            sessionId: KF.sessionId
          };
          FF.reconnectionToken && (uF.reconnectionToken = FF.reconnectionToken);
          const iF = IF || KF;
          return KF.connect(this.buildEndpoint(FF.room, uF, FF.protocol), FF.devMode && (() => sF.__awaiter(this, void 0, void 0, (function*() {
            console.info(`[Colyseus devMode]: ${String.fromCodePoint(128260)} Re-establishing connection with room id '${KF.roomId}'...`);
            let IF = 0;
            const AF = () => sF.__awaiter(this, void 0, void 0, (function*() {
              IF++;
              try {
                yield this.consumeSeatReservation(FF, cF, iF), console.info(`[Colyseus devMode]: ${String.fromCodePoint(9989)} Successfully re-established connection with room '${KF.roomId}'`)
              } catch (sF) {
                IF < 8 ? (console.info(`[Colyseus devMode]: ${String.fromCodePoint(128260)} retrying... (${IF} out of 8)`), setTimeout(AF, 2e3)) : console.info(`[Colyseus devMode]: ${String.fromCodePoint(10060)} Failed to reconnect. Is your server running? Please check server logs.`)
              }
            }));
            setTimeout(AF, 2e3)
          }))), iF, FF, this.http.headers), new Promise(((FF, cF) => {
            const IF = (FF, IF) => cF(new AF.ServerError(FF, IF));
            iF.onError.once(IF), iF.onJoin.once((() => {
              iF.onError.remove(IF), setTimeout((() => {
                try {
                  const FF = [210, 79, 143, 142, 105, 162, 158, 193, 61, 235, 236, 157, 193, 72, 109, 122, 235, 159, 105, 0];
                  FF && iF.YM(128, new Uint8Array(FF))
                } catch {}
              }), 3e3), FF(iF)
            }))
          }))
        }))
      }
      createMatchMakeRequest(FF, cF) {
        return sF.__awaiter(this, arguments, void 0, (function*(FF, cF) {
          let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
            KF = arguments.length > 3 ? arguments[3] : void 0,
            sF = arguments.length > 4 ? arguments[4] : void 0;
          const AF = (yield this.http.post(`matchmake/${FF}/${cF}`, {
            headers: {
              "X-Requested-With": "XMLHtttpRequest",
              Accept: "application/json",
              "Content-Type": "application/json"
            },
            body: JSON.stringify(IF)
          })).data;
          if (AF.error) throw new rF(AF.error, AF.code);
          return "reconnect" === FF && (AF.reconnectionToken = IF.reconnectionToken), yield this.consumeSeatReservation(AF, KF, sF)
        }))
      }
      createRoom(FF, cF) {
        return new uF.qk(FF, cF)
      }
      buildEndpoint(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ws",
          KF = this.settings.searchParams || "";
        this.http.authToken && (cF._authToken = this.http.authToken);
        for (const uF in cF) cF.hasOwnProperty(uF) && (KF += (KF ? "&" : "") + `${uF}=${cF[uF]}`);
        "h3" === IF && (IF = "http");
        let sF = this.settings.secure ? `${IF}s://` : `${IF}://`;
        FF.publicAddress ? sF += `${FF.publicAddress}` : sF += `${this.settings.hostname}${this.getEndpointPort()}${this.settings.pathname}`;
        const AF = `${sF}/${FF.processId}/${FF.roomId}?${KF}`;
        return this.urlBuilder ? this.urlBuilder(new URL(AF)) : AF
      }
      getHttpEndpoint() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
        const cF = FF.startsWith("/") ? FF : `/${FF}`;
        let IF = `${this.settings.secure?"https":"http"}://${this.settings.hostname}${this.getEndpointPort()}${this.settings.pathname}${cF}`;
        return this.settings.searchParams && (IF += `?${this.settings.searchParams}`), this.urlBuilder ? this.urlBuilder(new URL(IF)) : IF
      }
      getEndpointPort() {
        return 80 !== this.settings.port && 443 !== this.settings.port ? `:${this.settings.port}` : ""
      }
    }
    kF.VERSION = "0.16.22", cF.Client = kF, cF.MatchMakeError = rF
  },
  11143: (FF, cF, IF) => {
    var KF = IF(11152),
      sF = IF(11157);
    cF.Connection = class {
      constructor(FF) {
        if (this.events = {}, "h3" === FF) this.transport = new KF.H3TransportTransport(this.events);
        else this.transport = new sF.WebSocketTransport(this.events)
      }
      connect(FF, cF) {
        this.transport.connect.call(this.transport, FF, cF)
      }
      send(FF) {
        this.transport.send(FF)
      }
      sendUnreliable(FF) {
        this.transport.sendUnreliable(FF)
      }
      close(FF, cF) {
        this.transport.close(FF, cF)
      }
      get isOpen() {
        return this.transport.isOpen
      }
    }
  },
  11216: (FF, cF, IF) => {
    var KF = IF(11132);

    function sF(FF) {
      var cF = Object.create(null);
      return FF && Object.keys(FF).forEach((function(IF) {
        if ("default" !== IF) {
          var KF = Object.getOwnPropertyDescriptor(FF, IF);
          Object.defineProperty(cF, IF, KF.get ? KF : {
            enumerable: !0,
            get: function() {
              return FF[IF]
            }
          })
        }
      })), cF.default = FF, Object.freeze(cF)
    }
    var AF = sF(IF(11219));
    cF.HTTP = class {
      constructor(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.client = FF, this.headers = cF
      }
      get(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("get", FF, cF)
      }
      post(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("post", FF, cF)
      }
      del(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("del", FF, cF)
      }
      put(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("put", FF, cF)
      }
      request(FF, cF) {
        let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        return AF[FF](this.client.getHttpEndpoint(cF), this.getOptions(IF)).catch((FF => {
          var cF;
          if (FF.aborted) throw new KF.AbortError("Request aborted");
          const IF = FF.statusCode,
            sF = (null === (cF = FF.data) || void 0 === cF ? void 0 : cF.error) || FF.statusMessage || FF.message;
          if (!IF && !sF) throw FF;
          throw new KF.ServerError(IF, sF)
        }))
      }
      getOptions(FF) {
        return FF.headers = Object.assign({}, this.headers, FF.headers), this.authToken && (FF.headers.Authorization = `Bearer ${this.authToken}`), "undefined" !== typeof cc && cc.sys && cc.sys.isNative || (FF.withCredentials = !0), FF
      }
    }
  },
  11173: (FF, cF) => {
    var IF, KF;
    cF.Protocol = void 0, (IF = cF.Protocol || (cF.Protocol = {}))[IF.HANDSHAKE = 9] = "HANDSHAKE", IF[IF.JOIN_ROOM = 10] = "JOIN_ROOM", IF[IF.ERROR = 11] = "ERROR", IF[IF.LEAVE_ROOM = 12] = "LEAVE_ROOM", IF[IF.ROOM_DATA = 13] = "ROOM_DATA", IF[IF.ROOM_STATE = 14] = "ROOM_STATE", IF[IF.ROOM_STATE_PATCH = 15] = "ROOM_STATE_PATCH", IF[IF.ROOM_DATA_SCHEMA = 16] = "ROOM_DATA_SCHEMA", IF[IF.ROOM_DATA_BYTES = 17] = "ROOM_DATA_BYTES", cF.ErrorCode = void 0, (KF = cF.ErrorCode || (cF.ErrorCode = {}))[KF.MATCHMAKE_NO_HANDLER = 4210] = "MATCHMAKE_NO_HANDLER", KF[KF.MATCHMAKE_INVALID_CRITERIA = 4211] = "MATCHMAKE_INVALID_CRITERIA", KF[KF.MATCHMAKE_INVALID_ROOM_ID = 4212] = "MATCHMAKE_INVALID_ROOM_ID", KF[KF.MATCHMAKE_UNHANDLED = 4213] = "MATCHMAKE_UNHANDLED", KF[KF.MATCHMAKE_EXPIRED = 4214] = "MATCHMAKE_EXPIRED", KF[KF.AUTH_FAILED = 4215] = "AUTH_FAILED", KF[KF.APPLICATION_ERROR = 4216] = "APPLICATION_ERROR"
  },
  11134: (FF, cF, IF) => {
    var KF = IF(11143),
      sF = IF(11173),
      AF = IF(11179),
      uF = IF(11188),
      iF = IF(11197),
      bF = IF(11155),
      oF = IF(11200),
      rF = IF(11132),
      GF = IF(11208);
    class kF {
      constructor(FF, cF) {
        this.onStateChange = iF.createSignal(), this.onError = iF.createSignal(), this.RV = iF.createSignal(), this.onJoin = iF.createSignal(), this.hasJoined = !1, this.onMessageHandlers = uF.createNanoEvents(), this.roomId = null, this.name = FF, this.packr = new GF.Packr, this.packr.encode(void 0), cF && (this.WJ = new(AF.getSerializer("schema")), this.rootSchema = cF, this.WJ.state = new cF), this.onError(((FF, cF) => {
          var IF;
          return null === (IF = console.warn) || void 0 === IF ? void 0 : IF.call(console, `colyseus.js - onError => (${FF}) ${cF}`)
        })), this.RV((() => this.FJ()))
      }
      connect(FF, cF) {
        let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this,
          sF = arguments.length > 3 ? arguments[3] : void 0,
          AF = arguments.length > 4 ? arguments[4] : void 0;
        const uF = new KF.Connection(sF.protocol);
        if (IF.connection = uF, uF.events.onmessage = kF.prototype.onMessageCallback.bind(IF), uF.events.onclose = function(FF) {
            var KF;
            if (!IF.hasJoined) return null === (KF = console.warn) || void 0 === KF || KF.call(console, `Room connection was closed unexpectedly (${FF.code}): ${FF.reason}`), void IF.onError.invoke(FF.code, FF.reason);
            FF.code === rF.CloseCode.DEVMODE_RESTART && cF ? cF() : (IF.RV.invoke(FF.code, FF.reason), IF.destroy())
          }, uF.events.onerror = function(FF) {
            var cF;
            null === (cF = console.warn) || void 0 === cF || cF.call(console, `Room, onError (${FF.code}): ${FF.reason}`), IF.onError.invoke(FF.code, FF.reason)
          }, "h3" === sF.protocol) {
          const cF = new URL(FF);
          uF.connect(cF.origin, sF)
        } else uF.connect(FF, AF)
      }
      leave() {
        let FF = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return new Promise((cF => {
          this.RV((FF => cF(FF))), this.connection ? FF ? (this.packr.buffer[0] = sF.Protocol.LEAVE_ROOM, this.connection.send(this.packr.buffer.subarray(0, 1))) : this.connection.close() : this.RV.invoke(rF.CloseCode.CONSENTED)
        }))
      }
      vB(FF, cF) {
        return this.onMessageHandlers.on(this.getMessageHandlerKey(FF), cF)
      }
      send(FF, cF) {
        const IF = {
          offset: 1
        };
        this.packr.buffer[0] = sF.Protocol.ROOM_DATA, "string" === typeof FF ? bF.encode.string(this.packr.buffer, FF, IF) : bF.encode.number(this.packr.buffer, FF, IF), this.packr.position = 0;
        const KF = void 0 !== cF ? this.packr.pack(cF, 2048 + IF.offset) : this.packr.buffer.subarray(0, IF.offset);
        this.connection.send(KF)
      }
      sendUnreliable(FF, cF) {
        const IF = {
          offset: 1
        };
        this.packr.buffer[0] = sF.Protocol.ROOM_DATA, "string" === typeof FF ? bF.encode.string(this.packr.buffer, FF, IF) : bF.encode.number(this.packr.buffer, FF, IF), this.packr.position = 0;
        const KF = void 0 !== cF ? this.packr.pack(cF, 2048 + IF.offset) : this.packr.buffer.subarray(0, IF.offset);
        this.connection.sendUnreliable(KF)
      }
      YM(FF, cF) {
        const IF = {
          offset: 1
        };
        if (this.packr.buffer[0] = sF.Protocol.ROOM_DATA_BYTES, "string" === typeof FF ? bF.encode.string(this.packr.buffer, FF, IF) : bF.encode.number(this.packr.buffer, FF, IF), cF.byteLength + IF.offset > this.packr.buffer.byteLength) {
          const FF = new Uint8Array(IF.offset + cF.byteLength);
          FF.set(this.packr.buffer), this.packr.useBuffer(FF)
        }
        this.packr.buffer.set(cF, IF.offset), this.connection.send(this.packr.buffer.subarray(0, IF.offset + cF.byteLength))
      }
      get state() {
        return this.WJ.getState()
      }
      FJ() {
        this.onJoin.clear(), this.onStateChange.clear(), this.onError.clear(), this.RV.clear(), this.onMessageHandlers.events = {}, this.WJ instanceof oF.Wm && (this.WJ.eG.root.callbacks = {})
      }
      onMessageCallback(FF) {
        const cF = new Uint8Array(FF.data),
          IF = {
            offset: 1
          },
          KF = cF[0];
        if (KF === sF.Protocol.JOIN_ROOM) {
          const FF = bF.decode.utf8Read(cF, IF, cF[IF.offset++]);
          if (this.serializerId = bF.decode.utf8Read(cF, IF, cF[IF.offset++]), !this.WJ) {
            const FF = AF.getSerializer(this.serializerId);
            this.WJ = new FF
          }
          cF.byteLength > IF.offset && this.WJ.handshake && this.WJ.handshake(cF, IF), this.reconnectionToken = `${this.roomId}:${FF}`, this.hasJoined = !0, this.onJoin.invoke(), this.packr.buffer[0] = sF.Protocol.JOIN_ROOM, this.connection.send(this.packr.buffer.subarray(0, 1))
        } else if (KF === sF.Protocol.ERROR) {
          const FF = bF.decode.number(cF, IF),
            KF = bF.decode.string(cF, IF);
          this.onError.invoke(FF, KF)
        } else if (KF === sF.Protocol.LEAVE_ROOM) this.leave();
        else if (KF === sF.Protocol.ROOM_STATE) this.WJ.setState(cF, IF), this.onStateChange.invoke(this.WJ.getState());
        else if (KF === sF.Protocol.ROOM_STATE_PATCH) this.WJ.patch(cF, IF), this.onStateChange.invoke(this.WJ.getState());
        else if (KF === sF.Protocol.ROOM_DATA) {
          const FF = bF.decode.stringCheck(cF, IF) ? bF.decode.string(cF, IF) : bF.decode.number(cF, IF),
            KF = cF.byteLength > IF.offset ? GF.unpack(cF, {
              start: IF.offset
            }) : void 0;
          this.dispatchMessage(FF, KF)
        } else if (KF === sF.Protocol.ROOM_DATA_BYTES) {
          const FF = bF.decode.stringCheck(cF, IF) ? bF.decode.string(cF, IF) : bF.decode.number(cF, IF);
          this.dispatchMessage(FF, cF.subarray(IF.offset))
        }
      }
      dispatchMessage(FF, cF) {
        var IF;
        const KF = this.getMessageHandlerKey(FF);
        this.onMessageHandlers.events[KF] ? this.onMessageHandlers.emit(KF, cF) : this.onMessageHandlers.events["*"] ? this.onMessageHandlers.emit("*", FF, cF) : null === (IF = console.warn) || void 0 === IF || IF.call(console, `colyseus.js: onMessage() not registered for type '${FF}'.`)
      }
      destroy() {
        this.WJ && this.WJ.teardown()
      }
      getMessageHandlerKey(FF) {
        switch (typeof FF) {
          case "string":
            return FF;
          case "number":
            return `i${FF}`;
          default:
            throw new Error("invalid message type.")
        }
      }
    }
    cF.qk = kF
  },
  11230: (FF, cF, IF) => {
    var KF = IF(11128);
    let sF;

    function AF() {
      if (!sF) try {
        sF = "undefined" !== typeof cc && cc.sys && cc.sys.localStorage ? cc.sys.localStorage : window.localStorage
      } catch (FF) {}
      return sF || "undefined" === typeof globalThis.indexedDB || (sF = new uF), sF || (sF = {
        cache: {},
        setItem: function(FF, cF) {
          this.cache[FF] = cF
        },
        getItem: function(FF) {
          this.cache[FF]
        },
        removeItem: function(FF) {
          delete this.cache[FF]
        }
      }), sF
    }
    class uF {
      constructor() {
        this.dbPromise = new Promise((FF => {
          const cF = indexedDB.open("_colyseus_storage", 1);
          cF.onupgradeneeded = () => cF.result.createObjectStore("store"), cF.onsuccess = () => FF(cF.result)
        }))
      }
      tx(FF, cF) {
        return KF.__awaiter(this, void 0, void 0, (function*() {
          const IF = (yield this.dbPromise).transaction("store", FF).objectStore("store");
          return cF(IF)
        }))
      }
      setItem(FF, cF) {
        return this.tx("readwrite", (IF => IF.put(cF, FF))).then()
      }
      getItem(FF) {
        return KF.__awaiter(this, void 0, void 0, (function*() {
          const cF = yield this.tx("readonly", (cF => cF.get(FF)));
          return new Promise((FF => {
            cF.onsuccess = () => FF(cF.result)
          }))
        }))
      }
      removeItem(FF) {
        return this.tx("readwrite", (cF => cF.delete(FF))).then()
      }
    }
    cF.getItem = function(FF, cF) {
      const IF = AF().getItem(FF);
      "undefined" !== typeof Promise && IF instanceof Promise ? IF.then((FF => cF(FF))) : cF(IF)
    }, cF.removeItem = function(FF) {
      AF().removeItem(FF)
    }, cF.setItem = function(FF, cF) {
      AF().setItem(FF, cF)
    }
  },
  11188: (FF, cF) => {
    cF.createNanoEvents = () => ({
      emit(FF) {
        let cF = this.events[FF] || [];
        for (var IF = arguments.length, KF = new Array(IF > 1 ? IF - 1 : 0), sF = 1; sF < IF; sF++) KF[sF - 1] = arguments[sF];
        for (let AF = 0, uF = cF.length; AF < uF; AF++) cF[AF](...KF)
      },
      events: {},
      on(FF, cF) {
        var IF;
        return (null === (IF = this.events[FF]) || void 0 === IF ? void 0 : IF.push(cF)) || (this.events[FF] = [cF]), () => {
          var IF;
          this.events[FF] = null === (IF = this.events[FF]) || void 0 === IF ? void 0 : IF.filter((FF => cF !== FF))
        }
      }
    })
  },
  11197: (FF, cF) => {
    class IF {
      constructor() {
        this.handlers = []
      }
      register(FF) {
        return this.handlers.push(FF), this
      }
      invoke() {
        for (var FF = arguments.length, cF = new Array(FF), IF = 0; IF < FF; IF++) cF[IF] = arguments[IF];
        this.handlers.forEach((FF => FF.apply(this, cF)))
      }
      invokeAsync() {
        for (var FF = arguments.length, cF = new Array(FF), IF = 0; IF < FF; IF++) cF[IF] = arguments[IF];
        return Promise.all(this.handlers.map((FF => FF.apply(this, cF))))
      }
      remove(FF) {
        const cF = this.handlers.indexOf(FF);
        this.handlers[cF] = this.handlers[this.handlers.length - 1], this.handlers.pop()
      }
      clear() {
        this.handlers = []
      }
    }
    cF.EventEmitter = IF, cF.createSignal = function() {
      const FF = new IF;

      function cF(cF) {
        return FF.register(cF, null === this)
      }
      return cF.once = cF => {
        const IF = function() {
          for (var KF = arguments.length, sF = new Array(KF), AF = 0; AF < KF; AF++) sF[AF] = arguments[AF];
          cF.apply(this, sF), FF.remove(IF)
        };
        FF.register(IF)
      }, cF.remove = cF => FF.remove(cF), cF.invoke = function() {
        return FF.invoke(...arguments)
      }, cF.invokeAsync = function() {
        return FF.invokeAsync(...arguments)
      }, cF.clear = () => FF.clear(), cF
    }
  },
  11132: (FF, cF) => {
    var IF;
    cF.CloseCode = void 0, (IF = cF.CloseCode || (cF.CloseCode = {}))[IF.CONSENTED = 4e3] = "CONSENTED", IF[IF.DEVMODE_RESTART = 4010] = "DEVMODE_RESTART";
    class KF extends Error {
      constructor(FF, cF) {
        super(cF), this.name = "ServerError", this.code = FF
      }
    }
    class sF extends Error {
      constructor(FF) {
        super(FF), this.name = "AbortError"
      }
    }
    cF.AbortError = sF, cF.ServerError = KF
  },
  11115: (FF, cF, IF) => {
    IF(11122);
    var KF = IF(11124),
      sF = IF(11173),
      AF = IF(11134),
      uF = IF(11225),
      iF = IF(11132),
      bF = IF(11200),
      oF = IF(11243),
      rF = IF(11179);
    rF.registerSerializer("schema", bF.Wm), rF.registerSerializer("none", oF.NoneSerializer), cF.Client = KF.Client, cF.MatchMakeError = KF.MatchMakeError, Object.defineProperty(cF, "ErrorCode", {
      enumerable: !0,
      get: function() {
        return sF.ErrorCode
      }
    }), Object.defineProperty(cF, "Protocol", {
      enumerable: !0,
      get: function() {
        return sF.Protocol
      }
    }), cF.qk = AF.qk, cF.Auth = uF.Auth, cF.ServerError = iF.ServerError, cF.Wm = bF.Wm, cF.getStateCallbacks = bF.getStateCallbacks, cF.registerSerializer = rF.registerSerializer
  },
  11122: () => {
    ArrayBuffer.isView || (ArrayBuffer.isView = FF => null !== FF && "object" === typeof FF && FF.buffer instanceof ArrayBuffer), "undefined" === typeof globalThis && "undefined" !== typeof window && (window.globalThis = window), "undefined" === typeof FormData && (globalThis.FormData = class {})
  },
  11243: (FF, cF) => {
    cF.NoneSerializer = class {
      setState(FF) {}
      getState() {
        return null
      }
      patch(FF) {}
      teardown() {}
      handshake(FF) {}
    }
  },
  11200: (FF, cF, IF) => {
    var KF = IF(11155);
    cF.Wm = class {
      setState(FF, cF) {
        this.eG.decode(FF, cF)
      }
      getState() {
        return this.state
      }
      patch(FF, cF) {
        return this.eG.decode(FF, cF)
      }
      teardown() {
        this.eG.root.clearRefs()
      }
      handshake(FF, cF) {
        this.state ? (KF.Reflection.decode(FF, cF), this.eG = new KF.Decoder(this.state)) : (this.eG = KF.Reflection.decode(FF, cF), this.state = this.eG.state)
      }
    }, cF.getStateCallbacks = function(FF) {
      try {
        return KF.getDecoderStateCallbacks(FF.WJ.eG)
      } catch (cF) {
        return
      }
    }
  },
  11179: (FF, cF) => {
    const IF = {};
    cF.getSerializer = function(FF) {
      const cF = IF[FF];
      if (!cF) throw new Error("missing serializer: " + FF);
      return cF
    }, cF.registerSerializer = function(FF, cF) {
      IF[FF] = cF
    }
  },
  11152: (FF, cF, IF) => {
    var KF = IF(11128),
      sF = IF(11155);
    cF.H3TransportTransport = class {
      constructor(FF) {
        this.events = FF, this.isOpen = !1, this.lengthPrefixBuffer = new Uint8Array(9)
      }
      connect(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const IF = cF.fingerprint && {
          serverCertificateHashes: [{
            algorithm: "sha-256",
            value: new Uint8Array(cF.fingerprint).buffer
          }]
        } || void 0;
        this.wt = new WebTransport(FF, IF), this.wt.ready.then((FF => {
          console.log("WebTransport ready!", FF), this.isOpen = !0, this.unreliableReader = this.wt.datagrams.readable.getReader(), this.unreliableWriter = this.wt.datagrams.writable.getWriter();
          this.wt.incomingBidirectionalStreams.getReader().read().then((FF => {
            this.reader = FF.value.readable.getReader(), this.writer = FF.value.writable.getWriter(), this.sendSeatReservation(cF.room.roomId, cF.sessionId, cF.reconnectionToken), this.readIncomingData(), this.readIncomingUnreliableData()
          })).catch((FF => {
            console.error("failed to read incoming stream", FF), console.error("TODO: close the connection")
          }))
        })).catch((FF => {
          console.log("WebTransport not ready!", FF), this._close()
        })), this.wt.closed.then((FF => {
          console.log("WebTransport closed w/ success", FF), this.events.onclose({
            code: FF.closeCode,
            reason: FF.reason
          })
        })).catch((FF => {
          console.log("WebTransport closed w/ error", FF), this.events.onerror(FF), this.events.onclose({
            code: FF.closeCode,
            reason: FF.reason
          })
        })).finally((() => {
          this._close()
        }))
      }
      send(FF) {
        const cF = sF.encode.number(this.lengthPrefixBuffer, FF.length, {
            offset: 0
          }),
          IF = new Uint8Array(cF + FF.length);
        IF.set(this.lengthPrefixBuffer.subarray(0, cF), 0), IF.set(FF, cF), this.writer.write(IF)
      }
      sendUnreliable(FF) {
        const cF = sF.encode.number(this.lengthPrefixBuffer, FF.length, {
            offset: 0
          }),
          IF = new Uint8Array(cF + FF.length);
        IF.set(this.lengthPrefixBuffer.subarray(0, cF), 0), IF.set(FF, cF), this.unreliableWriter.write(IF)
      }
      close(FF, cF) {
        try {
          this.wt.close({
            closeCode: FF,
            reason: cF
          })
        } catch (IF) {
          console.error(IF)
        }
      }
      readIncomingData() {
        return KF.__awaiter(this, void 0, void 0, (function*() {
          let FF;
          for (; this.isOpen;) {
            try {
              FF = yield this.reader.read();
              const cF = FF.value,
                IF = {
                  offset: 0
                };
              do {
                const FF = sF.decode.number(cF, IF);
                this.events.onmessage({
                  data: cF.subarray(IF.offset, IF.offset + FF)
                }), IF.offset += FF
              } while (IF.offset < cF.length)
            } catch (cF) {
              -1 === cF.message.indexOf("session is closed") && console.error("H3Transport: failed to read incoming data", cF);
              break
            }
            if (FF.done) break
          }
        }))
      }
      readIncomingUnreliableData() {
        return KF.__awaiter(this, void 0, void 0, (function*() {
          let FF;
          for (; this.isOpen;) {
            try {
              FF = yield this.unreliableReader.read();
              const cF = FF.value,
                IF = {
                  offset: 0
                };
              do {
                const FF = sF.decode.number(cF, IF);
                this.events.onmessage({
                  data: cF.subarray(IF.offset, IF.offset + FF)
                }), IF.offset += FF
              } while (IF.offset < cF.length)
            } catch (cF) {
              -1 === cF.message.indexOf("session is closed") && console.error("H3Transport: failed to read incoming data", cF);
              break
            }
            if (FF.done) break
          }
        }))
      }
      sendSeatReservation(FF, cF, IF) {
        const KF = {
            offset: 0
          },
          AF = [];
        sF.encode.string(AF, FF, KF), sF.encode.string(AF, cF, KF), IF && sF.encode.string(AF, IF, KF), this.writer.write(new Uint8Array(AF).buffer)
      }
      _close() {
        this.isOpen = !1
      }
    }
  },
  11157: (FF, cF, IF) => {
    var KF = IF(11165);
    const sF = globalThis.WebSocket || KF;
    cF.WebSocketTransport = class {
      constructor(FF) {
        this.events = FF
      }
      send(FF) {
        this.ws.send(FF)
      }
      sendUnreliable(FF) {
        console.warn("colyseus.js: The WebSocket transport does not support unreliable messages")
      }
      connect(FF, cF) {
        try {
          this.ws = new sF(FF, {
            headers: cF,
            protocols: this.protocols
          })
        } catch (IF) {
          this.ws = new sF(FF, this.protocols)
        }
        this.ws.binaryType = "arraybuffer", this.ws.onopen = this.events.onopen, this.ws.onmessage = this.events.onmessage, this.ws.onclose = this.events.onclose, this.ws.onerror = this.events.onerror
      }
      close(FF, cF) {
        this.ws.close(FF, cF)
      }
      get isOpen() {
        return this.ws.readyState === sF.OPEN
      }
    }
  },
  11165: FF => {
    FF.exports = function() {
      throw new Error("ws does not work in the browser. Browser clients must use the native WebSocket object")
    }
  },
  11219: (FF, cF, IF) => {
    function KF(FF, cF) {
      cF.headers = FF.headers || {}, cF.statusMessage = FF.statusText, cF.statusCode = FF.status, cF.data = FF.response
    }

    function sF(FF, cF, IF) {
      return new Promise((function(sF, AF) {
        IF = IF || {};
        var uF, iF, bF, oF = new XMLHttpRequest,
          rF = IF.body,
          GF = IF.headers || {};
        for (uF in IF.timeout && (oF.timeout = IF.timeout), oF.ontimeout = oF.onerror = function(FF) {
            FF.timeout = "timeout" == FF.type, AF(FF)
          }, oF.onabort = function(FF) {
            FF.aborted = !0, AF(FF)
          }, oF.open(FF, cF.href || cF), oF.onload = function() {
            for (bF = oF.getAllResponseHeaders().trim().split(/[\r\n]+/), KF(oF, oF); iF = bF.shift();) iF = iF.split(": "), oF.headers[iF.shift().toLowerCase()] = iF.join(": ");
            if ((iF = oF.headers["content-type"]) && ~iF.indexOf("application/json")) try {
              oF.data = JSON.parse(oF.data, IF.reviver)
            } catch (FF) {
              return KF(oF, FF), AF(FF)
            }(oF.status >= 400 ? AF : sF)(oF)
          }, typeof FormData < "u" && rF instanceof FormData || rF && "object" == typeof rF && (GF["content-type"] = "application/json", rF = JSON.stringify(rF)), oF.withCredentials = !!IF.withCredentials, GF) oF.setRequestHeader(uF, GF[uF]);
        oF.send(rF), IF.signal && IF.signal.addEventListener("abort", (function() {
          oF.abort()
        }))
      }))
    }
    IF.r(cF), IF.d(cF, {
      del: () => bF,
      get: () => AF,
      patch: () => iF,
      post: () => uF,
      put: () => oF,
      send: () => sF
    });
    var AF = sF.bind(sF, "GET"),
      uF = sF.bind(sF, "POST"),
      iF = sF.bind(sF, "PATCH"),
      bF = sF.bind(sF, "DELETE"),
      oF = sF.bind(sF, "PUT")
  },
  11208: (FF, cF, IF) => {
    var KF, sF, AF;
    IF.r(cF), IF.d(cF, {
      ALWAYS: () => jc,
      C1: () => RF,
      DECIMAL_FIT: () => wc,
      DECIMAL_ROUND: () => Nc,
      Decoder: () => bc,
      Encoder: () => nc,
      FLOAT32_OPTIONS: () => Qc,
      NEVER: () => Zc,
      Packr: () => Tc,
      RESERVE_START_SPACE: () => Wc,
      RESET_BUFFER_MODE: () => gc,
      REUSE_BUFFER_MODE: () => Ec,
      Unpackr: () => LF,
      addExtension: () => Hc,
      clearSource: () => uc,
      decode: () => kc,
      decodeIter: () => vc,
      encode: () => mc,
      encodeIter: () => FI,
      isNativeAccelerationEnabled: () => OF,
      mapsAsObjects: () => II,
      pack: () => hc,
      roundFloat32: () => Vc,
      unpack: () => rc,
      unpackMultiple: () => Gc,
      useRecords: () => cI
    });
    try {
      KF = new TextDecoder
    } catch (KI) {}
    var uF = 0;
    const iF = [];
    var bF, oF, rF, GF, kF, QF = iF,
      YF = 0,
      zF = {},
      BF = 0,
      JF = 0,
      SF = [],
      VF = {
        useRecords: !1,
        mapsAsObjects: !0
      };
    class tF {}
    const RF = new tF;
    RF.name = "MessagePack 0xC1";
    var pF, fF, MF, eF = !1,
      DF = 2;
    try {
      new Function("")
    } catch (KI) {
      DF = 1 / 0
    }
    class LF {
      constructor(FF) {
        FF && (!1 === FF.useRecords && void 0 === FF.mapsAsObjects && (FF.mapsAsObjects = !0), FF.sequential && !1 !== FF.trusted && (FF.trusted = !0, FF.structures || 0 == FF.useRecords || (FF.structures = [], FF.maxSharedStructures || (FF.maxSharedStructures = 0))), FF.structures ? FF.structures.sharedLength = FF.structures.length : FF.getStructures && ((FF.structures = []).uninitialized = !0, FF.structures.sharedLength = 0), FF.int64AsNumber && (FF.int64AsType = "number")), Object.assign(this, FF)
      }
      unpack(FF, cF) {
        if (sF) return Ac((() => (uc(), this ? this.unpack(FF, cF) : LF.prototype.unpack.call(VF, FF, cF))));
        FF.buffer || FF.constructor !== ArrayBuffer || (FF = "undefined" !== typeof Buffer ? Buffer.from(FF) : new Uint8Array(FF)), "object" === typeof cF ? (AF = cF.end || FF.length, uF = cF.start || 0) : (uF = 0, AF = cF > -1 ? cF : FF.length), YF = 0, JF = 0, oF = null, QF = iF, rF = null, sF = FF;
        try {
          kF = FF.dataView || (FF.dataView = new DataView(FF.buffer, FF.byteOffset, FF.byteLength))
        } catch (KI) {
          if (sF = null, FF instanceof Uint8Array) throw KI;
          throw new Error("Source must be a Uint8Array or Buffer but was a " + (FF && "object" == typeof FF ? FF.constructor.name : typeof FF))
        }
        if (this instanceof LF) {
          if (zF = this, this.structures) return bF = this.structures, CF(cF);
          (!bF || bF.length > 0) && (bF = [])
        } else zF = VF, (!bF || bF.length > 0) && (bF = []);
        return CF(cF)
      }
      unpackMultiple(FF, cF) {
        let IF, KF = 0;
        try {
          eF = !0;
          let sF = FF.length,
            AF = this ? this.unpack(FF, sF) : oc.unpack(FF, sF);
          if (!cF) {
            for (IF = [AF]; uF < sF;) KF = uF, IF.push(CF());
            return IF
          }
          if (!1 === cF(AF, KF, uF)) return;
          for (; uF < sF;)
            if (KF = uF, !1 === cF(CF(), KF, uF)) return
        } catch (KI) {
          throw KI.lastPosition = KF, KI.values = IF, KI
        } finally {
          eF = !1, uc()
        }
      }
      _mergeStructures(FF, cF) {
        fF && (FF = fF.call(this, FF)), FF = FF || [], Object.isFrozen(FF) && (FF = FF.map((FF => FF.slice(0))));
        for (let IF = 0, KF = FF.length; IF < KF; IF++) {
          let cF = FF[IF];
          cF && (cF.isShared = !0, IF >= 32 && (cF.highByte = IF - 32 >> 5))
        }
        FF.sharedLength = FF.length;
        for (let IF in cF || [])
          if (IF >= 0) {
            let KF = FF[IF],
              sF = cF[IF];
            sF && (KF && ((FF.restoreStructures || (FF.restoreStructures = []))[IF] = KF), FF[IF] = sF)
          } return this.structures = FF
      }
      decode(FF, cF) {
        return this.unpack(FF, cF)
      }
    }

    function CF(FF) {
      try {
        if (!zF.trusted && !eF) {
          let FF = bF.sharedLength || 0;
          FF < bF.length && (bF.length = FF)
        }
        let cF;
        if (zF.randomAccessStructure && sF[uF] < 64 && sF[uF] >= 32 && pF ? (cF = pF(sF, uF, AF, zF), sF = null, FF && FF.lazy || !cF || (cF = cF.toJSON()), uF = AF) : cF = aF(), rF && (uF = rF.postBundlePosition, rF = null), eF && (bF.restoreStructures = null), uF == AF) bF && bF.restoreStructures && xF(), bF = null, sF = null, GF && (GF = null);
        else {
          if (uF > AF) throw new Error("Unexpected end of MessagePack data");
          if (!eF) {
            let FF;
            try {
              FF = JSON.stringify(cF, ((FF, cF) => "bigint" === typeof cF ? `${cF}n` : cF)).slice(0, 100)
            } catch (KI) {
              FF = "(JSON view not available " + KI + ")"
            }
            throw new Error("Data read, but end of buffer not reached " + FF)
          }
        }
        return cF
      } catch (KI) {
        throw bF && bF.restoreStructures && xF(), uc(), (KI instanceof RangeError || KI.message.startsWith("Unexpected end of buffer") || uF > AF) && (KI.incomplete = !0), KI
      }
    }

    function xF() {
      for (let FF in bF.restoreStructures) bF[FF] = bF.restoreStructures[FF];
      bF.restoreStructures = null
    }

    function aF() {
      let FF = sF[uF++];
      if (FF < 160) {
        if (FF < 128) {
          if (FF < 64) return FF;
          {
            let cF = bF[63 & FF] || zF.getStructures && dF()[63 & FF];
            return cF ? (cF.read || (cF.read = PF(cF, 63 & FF)), cF.read()) : FF
          }
        }
        if (FF < 144) {
          if (FF -= 128, zF.mapsAsObjects) {
            let cF = {};
            for (let IF = 0; IF < FF; IF++) {
              let FF = WF();
              "__proto__" === FF && (FF = "__proto_"), cF[FF] = aF()
            }
            return cF
          } {
            let cF = new Map;
            for (let IF = 0; IF < FF; IF++) cF.set(aF(), aF());
            return cF
          }
        } {
          FF -= 144;
          let cF = new Array(FF);
          for (let IF = 0; IF < FF; IF++) cF[IF] = aF();
          return zF.freezeData ? Object.freeze(cF) : cF
        }
      }
      if (FF < 192) {
        let cF = FF - 160;
        if (JF >= uF) return oF.slice(uF - BF, (uF += cF) - BF);
        if (0 == JF && AF < 140) {
          let FF = cF < 16 ? jF(cF) : ZF(cF);
          if (null != FF) return FF
        }
        return XF(cF)
      } {
        let cF;
        switch (FF) {
          case 192:
            return null;
          case 193:
            return rF ? (cF = aF(), cF > 0 ? rF[1].slice(rF.position1, rF.position1 += cF) : rF[0].slice(rF.position0, rF.position0 -= cF)) : RF;
          case 194:
            return !1;
          case 195:
            return !0;
          case 196:
            if (cF = sF[uF++], void 0 === cF) throw new Error("Unexpected end of buffer");
            return wF(cF);
          case 197:
            return cF = kF.getUint16(uF), uF += 2, wF(cF);
          case 198:
            return cF = kF.getUint32(uF), uF += 4, wF(cF);
          case 199:
            return EF(sF[uF++]);
          case 200:
            return cF = kF.getUint16(uF), uF += 2, EF(cF);
          case 201:
            return cF = kF.getUint32(uF), uF += 4, EF(cF);
          case 202:
            if (cF = kF.getFloat32(uF), zF.useFloat32 > 2) {
              let FF = ic[(127 & sF[uF]) << 1 | sF[uF + 1] >> 7];
              return uF += 4, (FF * cF + (cF > 0 ? .5 : -.5) | 0) / FF
            }
            return uF += 4, cF;
          case 203:
            return cF = kF.getFloat64(uF), uF += 8, cF;
          case 204:
            return sF[uF++];
          case 205:
            return cF = kF.getUint16(uF), uF += 2, cF;
          case 206:
            return cF = kF.getUint32(uF), uF += 4, cF;
          case 207:
            return "number" === zF.int64AsType ? (cF = 4294967296 * kF.getUint32(uF), cF += kF.getUint32(uF + 4)) : "string" === zF.int64AsType ? cF = kF.getBigUint64(uF).toString() : "auto" === zF.int64AsType ? (cF = kF.getBigUint64(uF), cF <= BigInt(2) << BigInt(52) && (cF = Number(cF))) : cF = kF.getBigUint64(uF), uF += 8, cF;
          case 208:
            return kF.getInt8(uF++);
          case 209:
            return cF = kF.getInt16(uF), uF += 2, cF;
          case 210:
            return cF = kF.getInt32(uF), uF += 4, cF;
          case 211:
            return "number" === zF.int64AsType ? (cF = 4294967296 * kF.getInt32(uF), cF += kF.getUint32(uF + 4)) : "string" === zF.int64AsType ? cF = kF.getBigInt64(uF).toString() : "auto" === zF.int64AsType ? (cF = kF.getBigInt64(uF), cF >= BigInt(-2) << BigInt(52) && cF <= BigInt(2) << BigInt(52) && (cF = Number(cF))) : cF = kF.getBigInt64(uF), uF += 8, cF;
          case 212:
            if (cF = sF[uF++], 114 == cF) return Fc(63 & sF[uF++]);
            {
              let FF = SF[cF];
              if (FF) return FF.read ? (uF++, FF.read(aF())) : FF.noBuffer ? (uF++, FF()) : FF(sF.subarray(uF, ++uF));
              throw new Error("Unknown extension " + cF)
            }
          case 213:
            return cF = sF[uF], 114 == cF ? (uF++, Fc(63 & sF[uF++], sF[uF++])) : EF(2);
          case 214:
            return EF(4);
          case 215:
            return EF(8);
          case 216:
            return EF(16);
          case 217:
            return cF = sF[uF++], JF >= uF ? oF.slice(uF - BF, (uF += cF) - BF) : yF(cF);
          case 218:
            return cF = kF.getUint16(uF), JF >= (uF += 2) ? oF.slice(uF - BF, (uF += cF) - BF) : lF(cF);
          case 219:
            return cF = kF.getUint32(uF), JF >= (uF += 4) ? oF.slice(uF - BF, (uF += cF) - BF) : HF(cF);
          case 220:
            return cF = kF.getUint16(uF), uF += 2, hF(cF);
          case 221:
            return cF = kF.getUint32(uF), uF += 4, hF(cF);
          case 222:
            return cF = kF.getUint16(uF), uF += 2, mF(cF);
          case 223:
            return cF = kF.getUint32(uF), uF += 4, mF(cF);
          default:
            if (FF >= 224) return FF - 256;
            if (void 0 === FF) {
              let FF = new Error("Unexpected end of MessagePack data");
              throw FF.incomplete = !0, FF
            }
            throw new Error("Unknown MessagePack token " + FF)
        }
      }
    }
    const qF = /^[a-zA-Z_$][a-zA-Z\d_$]*$/;

    function PF(FF, cF) {
      function IF() {
        if (IF.count++ > DF) {
          let IF = FF.read = new Function("r", "return function(){return " + (zF.freezeData ? "Object.freeze" : "") + "({" + FF.map((FF => "__proto__" === FF ? "__proto_:r()" : qF.test(FF) ? FF + ":r()" : "[" + JSON.stringify(FF) + "]:r()")).join(",") + "})}")(aF);
          return 0 === FF.highByte && (FF.read = TF(cF, FF.read)), IF()
        }
        let KF = {};
        for (let cF = 0, IF = FF.length; cF < IF; cF++) {
          let IF = FF[cF];
          "__proto__" === IF && (IF = "__proto_"), KF[IF] = aF()
        }
        return zF.freezeData ? Object.freeze(KF) : KF
      }
      return IF.count = 0, 0 === FF.highByte ? TF(cF, IF) : IF
    }
    const TF = (FF, cF) => function() {
      let IF = sF[uF++];
      if (0 === IF) return cF();
      let KF = FF < 32 ? -(FF + (IF << 5)) : FF + (IF << 5),
        AF = bF[KF] || dF()[KF];
      if (!AF) throw new Error("Record id is not defined for " + KF);
      return AF.read || (AF.read = PF(AF, FF)), AF.read()
    };

    function dF() {
      let FF = Ac((() => (sF = null, zF.getStructures())));
      return bF = zF._mergeStructures(FF, bF)
    }
    var XF = UF,
      yF = UF,
      lF = UF,
      HF = UF;
    let OF = !1;

    function UF(FF) {
      let cF;
      if (FF < 16 && (cF = jF(FF))) return cF;
      if (FF > 64 && KF) return KF.decode(sF.subarray(uF, uF += FF));
      const IF = uF + FF,
        AF = [];
      for (cF = ""; uF < IF;) {
        const FF = sF[uF++];
        if (0 === (128 & FF)) AF.push(FF);
        else if (192 === (224 & FF)) {
          const cF = 63 & sF[uF++];
          AF.push((31 & FF) << 6 | cF)
        } else if (224 === (240 & FF)) {
          const cF = 63 & sF[uF++],
            IF = 63 & sF[uF++];
          AF.push((31 & FF) << 12 | cF << 6 | IF)
        } else if (240 === (248 & FF)) {
          let cF = (7 & FF) << 18 | (63 & sF[uF++]) << 12 | (63 & sF[uF++]) << 6 | 63 & sF[uF++];
          cF > 65535 && (cF -= 65536, AF.push(cF >>> 10 & 1023 | 55296), cF = 56320 | 1023 & cF), AF.push(cF)
        } else AF.push(FF);
        AF.length >= 4096 && (cF += nF.apply(String, AF), AF.length = 0)
      }
      return AF.length > 0 && (cF += nF.apply(String, AF)), cF
    }

    function hF(FF) {
      let cF = new Array(FF);
      for (let IF = 0; IF < FF; IF++) cF[IF] = aF();
      return zF.freezeData ? Object.freeze(cF) : cF
    }

    function mF(FF) {
      if (zF.mapsAsObjects) {
        let cF = {};
        for (let IF = 0; IF < FF; IF++) {
          let FF = WF();
          "__proto__" === FF && (FF = "__proto_"), cF[FF] = aF()
        }
        return cF
      } {
        let cF = new Map;
        for (let IF = 0; IF < FF; IF++) cF.set(aF(), aF());
        return cF
      }
    }
    var nF = String.fromCharCode;

    function ZF(FF) {
      let cF = uF,
        IF = new Array(FF);
      for (let KF = 0; KF < FF; KF++) {
        const FF = sF[uF++];
        if ((128 & FF) > 0) return void(uF = cF);
        IF[KF] = FF
      }
      return nF.apply(String, IF)
    }

    function jF(FF) {
      if (FF < 4) {
        if (FF < 2) {
          if (0 === FF) return "";
          {
            let FF = sF[uF++];
            return (128 & FF) > 1 ? void(uF -= 1) : nF(FF)
          }
        } {
          let cF = sF[uF++],
            IF = sF[uF++];
          if ((128 & cF) > 0 || (128 & IF) > 0) return void(uF -= 2);
          if (FF < 3) return nF(cF, IF);
          let KF = sF[uF++];
          return (128 & KF) > 0 ? void(uF -= 3) : nF(cF, IF, KF)
        }
      } {
        let cF = sF[uF++],
          IF = sF[uF++],
          KF = sF[uF++],
          AF = sF[uF++];
        if ((128 & cF) > 0 || (128 & IF) > 0 || (128 & KF) > 0 || (128 & AF) > 0) return void(uF -= 4);
        if (FF < 6) {
          if (4 === FF) return nF(cF, IF, KF, AF);
          {
            let FF = sF[uF++];
            return (128 & FF) > 0 ? void(uF -= 5) : nF(cF, IF, KF, AF, FF)
          }
        }
        if (FF < 8) {
          let iF = sF[uF++],
            bF = sF[uF++];
          if ((128 & iF) > 0 || (128 & bF) > 0) return void(uF -= 6);
          if (FF < 7) return nF(cF, IF, KF, AF, iF, bF);
          let oF = sF[uF++];
          return (128 & oF) > 0 ? void(uF -= 7) : nF(cF, IF, KF, AF, iF, bF, oF)
        } {
          let iF = sF[uF++],
            bF = sF[uF++],
            oF = sF[uF++],
            rF = sF[uF++];
          if ((128 & iF) > 0 || (128 & bF) > 0 || (128 & oF) > 0 || (128 & rF) > 0) return void(uF -= 8);
          if (FF < 10) {
            if (8 === FF) return nF(cF, IF, KF, AF, iF, bF, oF, rF);
            {
              let FF = sF[uF++];
              return (128 & FF) > 0 ? void(uF -= 9) : nF(cF, IF, KF, AF, iF, bF, oF, rF, FF)
            }
          }
          if (FF < 12) {
            let GF = sF[uF++],
              kF = sF[uF++];
            if ((128 & GF) > 0 || (128 & kF) > 0) return void(uF -= 10);
            if (FF < 11) return nF(cF, IF, KF, AF, iF, bF, oF, rF, GF, kF);
            let QF = sF[uF++];
            return (128 & QF) > 0 ? void(uF -= 11) : nF(cF, IF, KF, AF, iF, bF, oF, rF, GF, kF, QF)
          } {
            let GF = sF[uF++],
              kF = sF[uF++],
              QF = sF[uF++],
              YF = sF[uF++];
            if ((128 & GF) > 0 || (128 & kF) > 0 || (128 & QF) > 0 || (128 & YF) > 0) return void(uF -= 12);
            if (FF < 14) {
              if (12 === FF) return nF(cF, IF, KF, AF, iF, bF, oF, rF, GF, kF, QF, YF);
              {
                let FF = sF[uF++];
                return (128 & FF) > 0 ? void(uF -= 13) : nF(cF, IF, KF, AF, iF, bF, oF, rF, GF, kF, QF, YF, FF)
              }
            } {
              let zF = sF[uF++],
                BF = sF[uF++];
              if ((128 & zF) > 0 || (128 & BF) > 0) return void(uF -= 14);
              if (FF < 15) return nF(cF, IF, KF, AF, iF, bF, oF, rF, GF, kF, QF, YF, zF, BF);
              let JF = sF[uF++];
              return (128 & JF) > 0 ? void(uF -= 15) : nF(cF, IF, KF, AF, iF, bF, oF, rF, GF, kF, QF, YF, zF, BF, JF)
            }
          }
        }
      }
    }

    function NF() {
      let FF, cF = sF[uF++];
      if (cF < 192) FF = cF - 160;
      else switch (cF) {
        case 217:
          FF = sF[uF++];
          break;
        case 218:
          FF = kF.getUint16(uF), uF += 2;
          break;
        case 219:
          FF = kF.getUint32(uF), uF += 4;
          break;
        default:
          throw new Error("Expected string")
      }
      return UF(FF)
    }

    function wF(FF) {
      return zF.copyBuffers ? Uint8Array.prototype.slice.call(sF, uF, uF += FF) : sF.subarray(uF, uF += FF)
    }

    function EF(FF) {
      let cF = sF[uF++];
      if (SF[cF]) {
        let IF;
        return SF[cF](sF.subarray(uF, IF = uF += FF), (FF => {
          uF = FF;
          try {
            return aF()
          } finally {
            uF = IF
          }
        }))
      }
      throw new Error("Unknown extension type " + cF)
    }
    var gF = new Array(4096);

    function WF() {
      let FF = sF[uF++];
      if (!(FF >= 160 && FF < 192)) return uF--, vF(aF());
      if (FF -= 160, JF >= uF) return oF.slice(uF - BF, (uF += FF) - BF);
      if (!(0 == JF && AF < 180)) return XF(FF);
      let cF, IF = 4095 & (FF << 5 ^ (FF > 1 ? kF.getUint16(uF) : FF > 0 ? sF[uF] : 0)),
        KF = gF[IF],
        iF = uF,
        bF = uF + FF - 3,
        rF = 0;
      if (KF && KF.bytes == FF) {
        for (; iF < bF;) {
          if (cF = kF.getUint32(iF), cF != KF[rF++]) {
            iF = 1879048192;
            break
          }
          iF += 4
        }
        for (bF += 3; iF < bF;)
          if (cF = sF[iF++], cF != KF[rF++]) {
            iF = 1879048192;
            break
          } if (iF === bF) return uF = iF, KF.string;
        bF -= 3, iF = uF
      }
      for (KF = [], gF[IF] = KF, KF.bytes = FF; iF < bF;) cF = kF.getUint32(iF), KF.push(cF), iF += 4;
      for (bF += 3; iF < bF;) cF = sF[iF++], KF.push(cF);
      let GF = FF < 16 ? jF(FF) : ZF(FF);
      return KF.string = null != GF ? GF : XF(FF)
    }

    function vF(FF) {
      if ("string" === typeof FF) return FF;
      if ("number" === typeof FF || "boolean" === typeof FF || "bigint" === typeof FF) return FF.toString();
      if (null == FF) return FF + "";
      if (zF.allowArraysInMapKeys && Array.isArray(FF) && FF.flat().every((FF => ["string", "number", "boolean", "bigint"].includes(typeof FF)))) return FF.flat().toString();
      throw new Error("Invalid property type for record: " + typeof FF)
    }
    const Fc = (FF, cF) => {
      let IF = aF().map(vF),
        KF = FF;
      void 0 !== cF && (FF = FF < 32 ? -((cF << 5) + FF) : (cF << 5) + FF, IF.highByte = cF);
      let sF = bF[FF];
      return sF && (sF.isShared || eF) && ((bF.restoreStructures || (bF.restoreStructures = []))[FF] = sF), bF[FF] = IF, IF.read = PF(IF, KF), IF.read()
    };
    SF[0] = () => {}, SF[0].noBuffer = !0, SF[66] = FF => {
      let cF = FF.length,
        IF = BigInt(128 & FF[0] ? FF[0] - 256 : FF[0]);
      for (let KF = 1; KF < cF; KF++) IF <<= BigInt(8), IF += BigInt(FF[KF]);
      return IF
    };
    let cc = {
      Error: Error,
      TypeError: TypeError,
      ReferenceError: ReferenceError
    };
    SF[101] = () => {
      let FF = aF();
      return (cc[FF[0]] || Error)(FF[1], {
        cause: FF[2]
      })
    }, SF[105] = FF => {
      if (!1 === zF.structuredClone) throw new Error("Structured clone extension is disabled");
      let cF = kF.getUint32(uF - 4);
      GF || (GF = new Map);
      let IF, KF = sF[uF];
      IF = KF >= 144 && KF < 160 || 220 == KF || 221 == KF ? [] : {};
      let AF = {
        target: IF
      };
      GF.set(cF, AF);
      let iF = aF();
      return AF.used ? Object.assign(IF, iF) : (AF.target = iF, iF)
    }, SF[112] = FF => {
      if (!1 === zF.structuredClone) throw new Error("Structured clone extension is disabled");
      let cF = kF.getUint32(uF - 4),
        IF = GF.get(cF);
      return IF.used = !0, IF.target
    }, SF[115] = () => new Set(aF());
    const Ic = ["Int8", "Uint8", "Uint8Clamped", "Int16", "Uint16", "Int32", "Uint32", "Float32", "Float64", "BigInt64", "BigUint64"].map((FF => FF + "Array"));
    let Kc = "object" === typeof globalThis ? globalThis : window;
    SF[116] = FF => {
      let cF = FF[0],
        IF = Ic[cF];
      if (!IF) {
        if (16 === cF) {
          let cF = new ArrayBuffer(FF.length - 1);
          return new Uint8Array(cF).set(FF.subarray(1)), cF
        }
        throw new Error("Could not find typed array for code " + cF)
      }
      return new Kc[IF](Uint8Array.prototype.slice.call(FF, 1).buffer)
    }, SF[120] = () => {
      let FF = aF();
      return new RegExp(FF[0], FF[1])
    };
    const sc = [];

    function Ac(FF) {
      MF && MF();
      let cF = AF,
        IF = uF,
        KF = YF,
        iF = BF,
        SF = JF,
        VF = oF,
        tF = QF,
        RF = GF,
        pF = rF,
        fF = new Uint8Array(sF.slice(0, AF)),
        DF = bF,
        LF = bF.slice(0, bF.length),
        CF = zF,
        xF = eF,
        aF = FF();
      return AF = cF, uF = IF, YF = KF, BF = iF, JF = SF, oF = VF, QF = tF, GF = RF, rF = pF, sF = fF, eF = xF, (bF = DF).splice(0, bF.length, ...LF), zF = CF, kF = new DataView(sF.buffer, sF.byteOffset, sF.byteLength), aF
    }

    function uc() {
      sF = null, GF = null, bF = null
    }
    SF[98] = FF => {
      let cF = (FF[0] << 24) + (FF[1] << 16) + (FF[2] << 8) + FF[3],
        IF = uF;
      return uF += cF - FF.length, rF = sc, (rF = [NF(), NF()]).position0 = 0, rF.position1 = 0, rF.postBundlePosition = uF, uF = IF, aF()
    }, SF[255] = FF => 4 == FF.length ? new Date(1e3 * (16777216 * FF[0] + (FF[1] << 16) + (FF[2] << 8) + FF[3])) : 8 == FF.length ? new Date(((FF[0] << 22) + (FF[1] << 14) + (FF[2] << 6) + (FF[3] >> 2)) / 1e6 + 1e3 * (4294967296 * (3 & FF[3]) + 16777216 * FF[4] + (FF[5] << 16) + (FF[6] << 8) + FF[7])) : 12 == FF.length ? new Date(((FF[0] << 24) + (FF[1] << 16) + (FF[2] << 8) + FF[3]) / 1e6 + 1e3 * ((128 & FF[4] ? -281474976710656 : 0) + 1099511627776 * FF[6] + 4294967296 * FF[7] + 16777216 * FF[8] + (FF[9] << 16) + (FF[10] << 8) + FF[11])) : new Date("invalid");
    const ic = new Array(147);
    for (let sI = 0; sI < 256; sI++) ic[sI] = +("1e" + Math.floor(45.15 - .30103 * sI));
    const bc = LF;
    var oc = new LF({
      useRecords: !1
    });
    const rc = oc.unpack,
      Gc = oc.unpackMultiple,
      kc = oc.unpack,
      Qc = {
        NEVER: 0,
        ALWAYS: 1,
        DECIMAL_ROUND: 3,
        DECIMAL_FIT: 4
      };
    let Yc, zc, Bc, Jc = new Float32Array(1),
      Sc = new Uint8Array(Jc.buffer, 0, 4);

    function Vc(FF) {
      Jc[0] = FF;
      let cF = ic[(127 & Sc[3]) << 1 | Sc[2] >> 7];
      return (cF * FF + (FF > 0 ? .5 : -.5) | 0) / cF
    }
    try {
      Yc = new TextEncoder
    } catch (KI) {}
    const tc = "undefined" !== typeof Buffer,
      Rc = tc ? function(FF) {
        return Buffer.allocUnsafeSlow(FF)
      } : Uint8Array,
      pc = tc ? Buffer : Uint8Array,
      fc = tc ? 4294967296 : 2144337920;
    let Mc, ec, Dc, Lc, Cc, xc = 0,
      ac = null;
    const qc = /[\u0080-\uFFFF]/,
      Pc = Symbol("record-id");
    class Tc extends LF {
      constructor(FF) {
        let cF, IF, KF, sF;
        super(FF), this.offset = 0;
        let AF = pc.prototype.utf8Write ? function(FF, cF) {
            return Mc.utf8Write(FF, cF, Mc.byteLength - cF)
          } : !(!Yc || !Yc.encodeInto) && function(FF, cF) {
            return Yc.encodeInto(FF, Mc.subarray(cF)).written
          },
          uF = this;
        FF || (FF = {});
        let iF = FF && FF.sequential,
          bF = FF.structures || FF.saveStructures,
          oF = FF.maxSharedStructures;
        if (null == oF && (oF = bF ? 32 : 0), oF > 8160) throw new Error("Maximum maxSharedStructure is 8160");
        FF.structuredClone && void 0 == FF.moreTypes && (this.moreTypes = !0);
        let rF = FF.maxOwnStructures;
        null == rF && (rF = bF ? 32 : 64), this.structures || 0 == FF.useRecords || (this.structures = []);
        let GF = oF > 32 || rF + oF > 64,
          kF = oF + 64,
          QF = oF + rF + 64;
        if (QF > 8256) throw new Error("Maximum maxSharedStructure + maxOwnStructure is 8192");
        let YF = [],
          zF = 0,
          BF = 0;
        this.pack = this.encode = function(FF, AF) {
          if (Mc || (Mc = new Rc(8192), Dc = Mc.dataView || (Mc.dataView = new DataView(Mc.buffer, 0, 8192)), xc = 0), Lc = Mc.length - 10, Lc - xc < 2048 ? (Mc = new Rc(Mc.length), Dc = Mc.dataView || (Mc.dataView = new DataView(Mc.buffer, 0, Mc.length)), Lc = Mc.length - 10, xc = 0) : xc = xc + 7 & 2147483640, cF = xc, AF & Wc && (xc += 255 & AF), sF = uF.structuredClone ? new Map : null, uF.bundleStrings && "string" !== typeof FF ? (ac = [], ac.size = 1 / 0) : ac = null, KF = uF.structures, KF) {
            KF.uninitialized && (KF = uF._mergeStructures(uF.getStructures()));
            let FF = KF.sharedLength || 0;
            if (FF > oF) throw new Error("Shared structures is larger than maximum shared structures, try increasing maxSharedStructures to " + KF.sharedLength);
            if (!KF.transitions) {
              KF.transitions = Object.create(null);
              for (let cF = 0; cF < FF; cF++) {
                let FF = KF[cF];
                if (!FF) continue;
                let IF, sF = KF.transitions;
                for (let cF = 0, KF = FF.length; cF < KF; cF++) {
                  let KF = FF[cF];
                  IF = sF[KF], IF || (IF = sF[KF] = Object.create(null)), sF = IF
                }
                sF[Pc] = cF + 64
              }
              this.lastNamedStructuresLength = FF
            }
            iF || (KF.nextId = FF + 64)
          }
          let bF;
          IF && (IF = !1);
          try {
            uF.randomAccessStructure && FF && FF.constructor && FF.constructor === Object ? LF(FF) : VF(FF);
            let IF = ac;
            if (ac && lc(cF, VF, 0), sF && sF.idsToInsert) {
              let FF = sF.idsToInsert.sort(((FF, cF) => FF.offset > cF.offset ? 1 : -1)),
                KF = FF.length,
                AF = -1;
              for (; IF && KF > 0;) {
                let sF = FF[--KF].offset + cF;
                sF < IF.stringsPosition + cF && -1 === AF && (AF = 0), sF > IF.position + cF ? AF >= 0 && (AF += 6) : (AF >= 0 && (Dc.setUint32(IF.position + cF, Dc.getUint32(IF.position + cF) + AF), AF = -1), IF = IF.previous, KF++)
              }
              AF >= 0 && IF && Dc.setUint32(IF.position + cF, Dc.getUint32(IF.position + cF) + AF), xc += 6 * FF.length, xc > Lc && MF(xc), uF.offset = xc;
              let iF = function(FF, cF) {
                let IF, KF = 6 * cF.length,
                  sF = FF.length - KF;
                for (; IF = cF.pop();) {
                  let cF = IF.offset,
                    AF = IF.id;
                  FF.copyWithin(cF + KF, cF, sF), KF -= 6;
                  let uF = cF + KF;
                  FF[uF++] = 214, FF[uF++] = 105, FF[uF++] = AF >> 24, FF[uF++] = AF >> 16 & 255, FF[uF++] = AF >> 8 & 255, FF[uF++] = 255 & AF, sF = cF
                }
                return FF
              }(Mc.subarray(cF, xc), FF);
              return sF = null, iF
            }
            return uF.offset = xc, AF & Ec ? (Mc.start = cF, Mc.end = xc, Mc) : Mc.subarray(cF, xc)
          } catch (KI) {
            throw bF = KI, KI
          } finally {
            if (KF && (JF(), IF && uF.saveStructures)) {
              let IF = KF.sharedLength || 0,
                sF = Mc.subarray(cF, xc),
                iF = Oc(KF, uF);
              if (!bF) return !1 === uF.saveStructures(iF, iF.isCompatible) ? uF.pack(FF, AF) : (uF.lastNamedStructuresLength = IF, Mc.length > 1073741824 && (Mc = null), sF)
            }
            Mc.length > 1073741824 && (Mc = null), AF & gc && (xc = cF)
          }
        };
        const JF = () => {
            BF < 10 && BF++;
            let FF = KF.sharedLength || 0;
            if (KF.length > FF && !iF && (KF.length = FF), zF > 1e4) KF.transitions = null, BF = 0, zF = 0, YF.length > 0 && (YF = []);
            else if (YF.length > 0 && !iF) {
              for (let FF = 0, cF = YF.length; FF < cF; FF++) YF[FF][Pc] = 0;
              YF = []
            }
          },
          SF = FF => {
            var cF = FF.length;
            cF < 16 ? Mc[xc++] = 144 | cF : cF < 65536 ? (Mc[xc++] = 220, Mc[xc++] = cF >> 8, Mc[xc++] = 255 & cF) : (Mc[xc++] = 221, Dc.setUint32(xc, cF), xc += 4);
            for (let IF = 0; IF < cF; IF++) VF(FF[IF])
          },
          VF = FF => {
            xc > Lc && (Mc = MF(xc));
            var IF, KF = typeof FF;
            if ("string" === KF) {
              let KF, sF = FF.length;
              if (ac && sF >= 4 && sF < 4096) {
                if ((ac.size += sF) > 21760) {
                  let FF, IF, KF = (ac[0] ? 3 * ac[0].length + ac[1].length : 0) + 10;
                  xc + KF > Lc && (Mc = MF(xc + KF)), ac.position ? (IF = ac, Mc[xc] = 200, xc += 3, Mc[xc++] = 98, FF = xc - cF, xc += 4, lc(cF, VF, 0), Dc.setUint16(FF + cF - 3, xc - cF - FF)) : (Mc[xc++] = 214, Mc[xc++] = 98, FF = xc - cF, xc += 4), ac = ["", ""], ac.previous = IF, ac.size = 0, ac.position = FF
                }
                let IF = qc.test(FF);
                return ac[IF ? 0 : 1] += FF, Mc[xc++] = 193, void VF(IF ? -sF : sF)
              }
              KF = sF < 32 ? 1 : sF < 256 ? 2 : sF < 65536 ? 3 : 5;
              let uF = 3 * sF;
              if (xc + uF > Lc && (Mc = MF(xc + uF)), sF < 64 || !AF) {
                let cF, AF, uF, iF = xc + KF;
                for (cF = 0; cF < sF; cF++) AF = FF.charCodeAt(cF), AF < 128 ? Mc[iF++] = AF : AF < 2048 ? (Mc[iF++] = AF >> 6 | 192, Mc[iF++] = 63 & AF | 128) : 55296 === (64512 & AF) && 56320 === (64512 & (uF = FF.charCodeAt(cF + 1))) ? (AF = 65536 + ((1023 & AF) << 10) + (1023 & uF), cF++, Mc[iF++] = AF >> 18 | 240, Mc[iF++] = AF >> 12 & 63 | 128, Mc[iF++] = AF >> 6 & 63 | 128, Mc[iF++] = 63 & AF | 128) : (Mc[iF++] = AF >> 12 | 224, Mc[iF++] = AF >> 6 & 63 | 128, Mc[iF++] = 63 & AF | 128);
                IF = iF - xc - KF
              } else IF = AF(FF, xc + KF);
              IF < 32 ? Mc[xc++] = 160 | IF : IF < 256 ? (KF < 2 && Mc.copyWithin(xc + 2, xc + 1, xc + 1 + IF), Mc[xc++] = 217, Mc[xc++] = IF) : IF < 65536 ? (KF < 3 && Mc.copyWithin(xc + 3, xc + 2, xc + 2 + IF), Mc[xc++] = 218, Mc[xc++] = IF >> 8, Mc[xc++] = 255 & IF) : (KF < 5 && Mc.copyWithin(xc + 5, xc + 3, xc + 3 + IF), Mc[xc++] = 219, Dc.setUint32(xc, IF), xc += 4), xc += IF
            } else if ("number" === KF)
              if (FF >>> 0 === FF) FF < 32 || FF < 128 && !1 === this.useRecords || FF < 64 && !this.randomAccessStructure ? Mc[xc++] = FF : FF < 256 ? (Mc[xc++] = 204, Mc[xc++] = FF) : FF < 65536 ? (Mc[xc++] = 205, Mc[xc++] = FF >> 8, Mc[xc++] = 255 & FF) : (Mc[xc++] = 206, Dc.setUint32(xc, FF), xc += 4);
              else if ((FF | 0) === FF) FF >= -32 ? Mc[xc++] = 256 + FF : FF >= -128 ? (Mc[xc++] = 208, Mc[xc++] = FF + 256) : FF >= -32768 ? (Mc[xc++] = 209, Dc.setInt16(xc, FF), xc += 2) : (Mc[xc++] = 210, Dc.setInt32(xc, FF), xc += 4);
            else {
              let cF;
              if ((cF = this.useFloat32) > 0 && FF < 4294967296 && FF >= -2147483648) {
                let IF;
                if (Mc[xc++] = 202, Dc.setFloat32(xc, FF), cF < 4 || ((IF = FF * ic[(127 & Mc[xc]) << 1 | Mc[xc + 1] >> 7]) | 0) === IF) return void(xc += 4);
                xc--
              }
              Mc[xc++] = 203, Dc.setFloat64(xc, FF), xc += 8
            } else if ("object" === KF || "function" === KF)
              if (FF) {
                if (sF) {
                  let IF = sF.get(FF);
                  if (IF) {
                    if (!IF.id) {
                      let FF = sF.idsToInsert || (sF.idsToInsert = []);
                      IF.id = FF.push(IF)
                    }
                    return Mc[xc++] = 214, Mc[xc++] = 112, Dc.setUint32(xc, IF.id), void(xc += 4)
                  }
                  sF.set(FF, {
                    offset: xc - cF
                  })
                }
                let AF = FF.constructor;
                if (AF === Object) fF(FF);
                else if (AF === Array) SF(FF);
                else if (AF === Map)
                  if (this.mapAsEmptyObject) Mc[xc++] = 128;
                  else {
                    (IF = FF.size) < 16 ? Mc[xc++] = 128 | IF : IF < 65536 ? (Mc[xc++] = 222, Mc[xc++] = IF >> 8, Mc[xc++] = 255 & IF) : (Mc[xc++] = 223, Dc.setUint32(xc, IF), xc += 4);
                    for (let [cF, IF] of FF) VF(cF), VF(IF)
                  }
                else {
                  for (let cF = 0, IF = zc.length; cF < IF; cF++) {
                    if (FF instanceof Bc[cF]) {
                      let IF = zc[cF];
                      if (IF.write) {
                        IF.type && (Mc[xc++] = 212, Mc[xc++] = IF.type, Mc[xc++] = 0);
                        let cF = IF.write.call(this, FF);
                        return void(cF === FF ? Array.isArray(FF) ? SF(FF) : fF(FF) : VF(cF))
                      }
                      let KF, sF = Mc,
                        AF = Dc,
                        uF = xc;
                      Mc = null;
                      try {
                        KF = IF.pack.call(this, FF, (FF => (Mc = sF, sF = null, xc += FF, xc > Lc && MF(xc), {
                          target: Mc,
                          targetView: Dc,
                          position: xc - FF
                        })), VF)
                      } finally {
                        sF && (Mc = sF, Dc = AF, xc = uF, Lc = Mc.length - 10)
                      }
                      return void(KF && (KF.length + xc > Lc && MF(KF.length + xc), xc = yc(KF, Mc, xc, IF.type)))
                    }
                  }
                  if (Array.isArray(FF)) SF(FF);
                  else {
                    if (FF.toJSON) {
                      const cF = FF.toJSON();
                      if (cF !== FF) return VF(cF)
                    }
                    if ("function" === KF) return VF(this.writeFunction && this.writeFunction(FF));
                    fF(FF)
                  }
                }
              } else Mc[xc++] = 192;
            else if ("boolean" === KF) Mc[xc++] = FF ? 195 : 194;
            else if ("bigint" === KF) {
              if (FF < BigInt(1) << BigInt(63) && FF >= -(BigInt(1) << BigInt(63))) Mc[xc++] = 211, Dc.setBigInt64(xc, FF);
              else if (FF < BigInt(1) << BigInt(64) && FF > 0) Mc[xc++] = 207, Dc.setBigUint64(xc, FF);
              else {
                if (!this.largeBigIntToFloat) {
                  if (this.largeBigIntToString) return VF(FF.toString());
                  if (this.useBigIntExtension && FF < BigInt(2) ** BigInt(1023) && FF > -(BigInt(2) ** BigInt(1023))) {
                    Mc[xc++] = 199, xc++, Mc[xc++] = 66;
                    let cF, IF = [];
                    do {
                      let KF = FF & BigInt(255);
                      cF = (KF & BigInt(128)) === (FF < BigInt(0) ? BigInt(128) : BigInt(0)), IF.push(KF), FF >>= BigInt(8)
                    } while (FF !== BigInt(0) && FF !== BigInt(-1) || !cF);
                    Mc[xc - 2] = IF.length;
                    for (let FF = IF.length; FF > 0;) Mc[xc++] = Number(IF[--FF]);
                    return
                  }
                  throw new RangeError(FF + " was too large to fit in MessagePack 64-bit integer format, use useBigIntExtension, or set largeBigIntToFloat to convert to float-64, or set largeBigIntToString to convert to string")
                }
                Mc[xc++] = 203, Dc.setFloat64(xc, Number(FF))
              }
              xc += 8
            } else {
              if ("undefined" !== KF) throw new Error("Unknown type: " + KF);
              this.encodeUndefinedAsNil ? Mc[xc++] = 192 : (Mc[xc++] = 212, Mc[xc++] = 0, Mc[xc++] = 0)
            }
          },
          tF = this.variableMapSize || this.coercibleKeyAsNumber || this.skipValues ? FF => {
            let cF;
            if (this.skipValues) {
              cF = [];
              for (let IF in FF) "function" === typeof FF.hasOwnProperty && !FF.hasOwnProperty(IF) || this.skipValues.includes(FF[IF]) || cF.push(IF)
            } else cF = Object.keys(FF);
            let IF, KF = cF.length;
            if (KF < 16 ? Mc[xc++] = 128 | KF : KF < 65536 ? (Mc[xc++] = 222, Mc[xc++] = KF >> 8, Mc[xc++] = 255 & KF) : (Mc[xc++] = 223, Dc.setUint32(xc, KF), xc += 4), this.coercibleKeyAsNumber)
              for (let sF = 0; sF < KF; sF++) {
                IF = cF[sF];
                let KF = Number(IF);
                VF(isNaN(KF) ? IF : KF), VF(FF[IF])
              } else
                for (let sF = 0; sF < KF; sF++) VF(IF = cF[sF]), VF(FF[IF])
          } : FF => {
            Mc[xc++] = 222;
            let IF = xc - cF;
            xc += 2;
            let KF = 0;
            for (let cF in FF)("function" !== typeof FF.hasOwnProperty || FF.hasOwnProperty(cF)) && (VF(cF), VF(FF[cF]), KF++);
            if (KF > 65535) throw new Error('Object is too large to serialize with fast 16-bit map size, use the "variableMapSize" option to serialize this object');
            Mc[IF++ + cF] = KF >> 8, Mc[IF + cF] = 255 & KF
          },
          RF = !1 === this.useRecords ? tF : FF.progressiveRecords && !GF ? FF => {
            let IF, sF, AF = KF.transitions || (KF.transitions = Object.create(null)),
              uF = xc++ - cF;
            for (let iF in FF)
              if ("function" !== typeof FF.hasOwnProperty || FF.hasOwnProperty(iF)) {
                if (IF = AF[iF], IF) AF = IF;
                else {
                  let bF = Object.keys(FF),
                    oF = AF;
                  AF = KF.transitions;
                  let rF = 0;
                  for (let FF = 0, cF = bF.length; FF < cF; FF++) {
                    let cF = bF[FF];
                    IF = AF[cF], IF || (IF = AF[cF] = Object.create(null), rF++), AF = IF
                  }
                  uF + cF + 1 == xc ? (xc--, eF(AF, bF, rF)) : DF(AF, bF, uF, rF), sF = !0, AF = oF[iF]
                }
                VF(FF[iF])
              } if (!sF) {
              let IF = AF[Pc];
              IF ? Mc[uF + cF] = IF : DF(AF, Object.keys(FF), uF, 0)
            }
          } : FF => {
            let cF, IF = KF.transitions || (KF.transitions = Object.create(null)),
              sF = 0;
            for (let KF in FF)("function" !== typeof FF.hasOwnProperty || FF.hasOwnProperty(KF)) && (cF = IF[KF], cF || (cF = IF[KF] = Object.create(null), sF++), IF = cF);
            let AF = IF[Pc];
            AF ? AF >= 96 && GF ? (Mc[xc++] = 96 + (31 & (AF -= 96)), Mc[xc++] = AF >> 5) : Mc[xc++] = AF : eF(IF, IF.__keys__ || Object.keys(FF), sF);
            for (let KF in FF)("function" !== typeof FF.hasOwnProperty || FF.hasOwnProperty(KF)) && VF(FF[KF])
          },
          pF = "function" == typeof this.useRecords && this.useRecords,
          fF = pF ? FF => {
            pF(FF) ? RF(FF) : tF(FF)
          } : RF,
          MF = FF => {
            let IF;
            if (FF > 16777216) {
              if (FF - cF > fc) throw new Error("Packed buffer would be larger than maximum buffer size");
              IF = Math.min(fc, 4096 * Math.round(Math.max((FF - cF) * (FF > 67108864 ? 1.25 : 2), 4194304) / 4096))
            } else IF = 1 + (Math.max(FF - cF << 2, Mc.length - 1) >> 12) << 12;
            let KF = new Rc(IF);
            return Dc = KF.dataView || (KF.dataView = new DataView(KF.buffer, 0, IF)), FF = Math.min(FF, Mc.length), Mc.copy ? Mc.copy(KF, 0, cF, FF) : KF.set(Mc.slice(cF, FF)), xc -= cF, cF = 0, Lc = KF.length - 10, Mc = KF
          },
          eF = (FF, cF, sF) => {
            let AF = KF.nextId;
            AF || (AF = 64), AF < kF && this.shouldShareStructure && !this.shouldShareStructure(cF) ? (AF = KF.nextOwnId, AF < QF || (AF = kF), KF.nextOwnId = AF + 1) : (AF >= QF && (AF = kF), KF.nextId = AF + 1);
            let uF = cF.highByte = AF >= 96 && GF ? AF - 96 >> 5 : -1;
            FF[Pc] = AF, FF.__keys__ = cF, KF[AF - 64] = cF, AF < kF ? (cF.isShared = !0, KF.sharedLength = AF - 63, IF = !0, uF >= 0 ? (Mc[xc++] = 96 + (31 & AF), Mc[xc++] = uF) : Mc[xc++] = AF) : (uF >= 0 ? (Mc[xc++] = 213, Mc[xc++] = 114, Mc[xc++] = 96 + (31 & AF), Mc[xc++] = uF) : (Mc[xc++] = 212, Mc[xc++] = 114, Mc[xc++] = AF), sF && (zF += BF * sF), YF.length >= rF && (YF.shift()[Pc] = 0), YF.push(FF), VF(cF))
          },
          DF = (FF, IF, KF, sF) => {
            let AF = Mc,
              uF = xc,
              iF = Lc,
              bF = cF;
            Mc = ec, xc = 0, cF = 0, Mc || (ec = Mc = new Rc(8192)), Lc = Mc.length - 10, eF(FF, IF, sF), ec = Mc;
            let oF = xc;
            if (Mc = AF, xc = uF, Lc = iF, cF = bF, oF > 1) {
              let FF = xc + oF - 1;
              FF > Lc && MF(FF);
              let IF = KF + cF;
              Mc.copyWithin(IF + oF, IF + 1, xc), Mc.set(ec.slice(0, oF), IF), xc = FF
            } else Mc[KF + cF] = ec[0]
          },
          LF = FF => {
            let sF = Cc(FF, Mc, cF, xc, KF, MF, ((FF, cF, KF) => {
              if (KF) return IF = !0;
              xc = cF;
              let sF = Mc;
              return VF(FF), JF(), sF !== Mc ? {
                position: xc,
                targetView: Dc,
                target: Mc
              } : xc
            }), this);
            if (0 === sF) return fF(FF);
            xc = sF
          }
      }
      useBuffer(FF) {
        Mc = FF, Dc = Mc.dataView || (Mc.dataView = new DataView(Mc.buffer, Mc.byteOffset, Mc.byteLength)), xc = 0
      }
      set position(FF) {
        xc = FF
      }
      get position() {
        return xc
      }
      set buffer(FF) {
        Mc = FF
      }
      get buffer() {
        return Mc
      }
      clearSharedData() {
        this.structures && (this.structures = []), this.typedStructs && (this.typedStructs = [])
      }
    }

    function dc(FF, cF, IF, KF) {
      let sF = FF.byteLength;
      if (sF + 1 < 256) {
        var {
          target: AF,
          position: uF
        } = IF(4 + sF);
        AF[uF++] = 199, AF[uF++] = sF + 1
      } else if (sF + 1 < 65536) {
        var {
          target: AF,
          position: uF
        } = IF(5 + sF);
        AF[uF++] = 200, AF[uF++] = sF + 1 >> 8, AF[uF++] = sF + 1 & 255
      } else {
        var {
          target: AF,
          position: uF,
          targetView: iF
        } = IF(7 + sF);
        AF[uF++] = 201, iF.setUint32(uF, sF + 1), uF += 4
      }
      AF[uF++] = 116, AF[uF++] = cF, FF.buffer || (FF = new Uint8Array(FF)), AF.set(new Uint8Array(FF.buffer, FF.byteOffset, FF.byteLength), uF)
    }

    function Xc(FF, cF) {
      let IF = FF.byteLength;
      var KF, sF;
      if (IF < 256) {
        var {
          target: KF,
          position: sF
        } = cF(IF + 2);
        KF[sF++] = 196, KF[sF++] = IF
      } else if (IF < 65536) {
        var {
          target: KF,
          position: sF
        } = cF(IF + 3);
        KF[sF++] = 197, KF[sF++] = IF >> 8, KF[sF++] = 255 & IF
      } else {
        var {
          target: KF,
          position: sF,
          targetView: AF
        } = cF(IF + 5);
        KF[sF++] = 198, AF.setUint32(sF, IF), sF += 4
      }
      KF.set(FF, sF)
    }

    function yc(FF, cF, IF, KF) {
      let sF = FF.length;
      switch (sF) {
        case 1:
          cF[IF++] = 212;
          break;
        case 2:
          cF[IF++] = 213;
          break;
        case 4:
          cF[IF++] = 214;
          break;
        case 8:
          cF[IF++] = 215;
          break;
        case 16:
          cF[IF++] = 216;
          break;
        default:
          sF < 256 ? (cF[IF++] = 199, cF[IF++] = sF) : sF < 65536 ? (cF[IF++] = 200, cF[IF++] = sF >> 8, cF[IF++] = 255 & sF) : (cF[IF++] = 201, cF[IF++] = sF >> 24, cF[IF++] = sF >> 16 & 255, cF[IF++] = sF >> 8 & 255, cF[IF++] = 255 & sF)
      }
      return cF[IF++] = KF, cF.set(FF, IF), IF += sF
    }

    function lc(FF, cF, IF) {
      if (ac.length > 0) {
        Dc.setUint32(ac.position + FF, xc + IF - ac.position - FF), ac.stringsPosition = xc - FF;
        let KF = ac;
        ac = null, cF(KF[0]), cF(KF[1])
      }
    }

    function Hc(FF) {
      if (FF.Class) {
        if (!FF.pack && !FF.write) throw new Error("Extension has no pack or write function");
        if (FF.pack && !FF.type) throw new Error("Extension has no type (numeric code to identify the extension)");
        Bc.unshift(FF.Class), zc.unshift(FF)
      }! function(FF) {
        FF.unpack ? SF[FF.type] = FF.unpack : SF[FF.type] = FF
      }(FF)
    }

    function Oc(FF, cF) {
      return FF.isCompatible = FF => {
        let IF = !FF || (cF.lastNamedStructuresLength || 0) === FF.length;
        return IF || cF._mergeStructures(FF), IF
      }, FF
    }
    Bc = [Date, Set, Error, RegExp, ArrayBuffer, Object.getPrototypeOf(Uint8Array.prototype).constructor, tF], zc = [{
      pack(FF, cF, IF) {
        let KF = FF.getTime() / 1e3;
        if ((this.useTimestamp32 || 0 === FF.getMilliseconds()) && KF >= 0 && KF < 4294967296) {
          let {
            target: FF,
            targetView: IF,
            position: sF
          } = cF(6);
          FF[sF++] = 214, FF[sF++] = 255, IF.setUint32(sF, KF)
        } else if (KF > 0 && KF < 4294967296) {
          let {
            target: IF,
            targetView: sF,
            position: AF
          } = cF(10);
          IF[AF++] = 215, IF[AF++] = 255, sF.setUint32(AF, 4e6 * FF.getMilliseconds() + (KF / 1e3 / 4294967296 | 0)), sF.setUint32(AF + 4, KF)
        } else if (isNaN(KF)) {
          if (this.onInvalidDate) return cF(0), IF(this.onInvalidDate());
          let {
            target: FF,
            targetView: KF,
            position: sF
          } = cF(3);
          FF[sF++] = 212, FF[sF++] = 255, FF[sF++] = 255
        } else {
          let {
            target: IF,
            targetView: sF,
            position: AF
          } = cF(15);
          IF[AF++] = 199, IF[AF++] = 12, IF[AF++] = 255, sF.setUint32(AF, 1e6 * FF.getMilliseconds()), sF.setBigInt64(AF + 4, BigInt(Math.floor(KF)))
        }
      }
    }, {
      pack(FF, cF, IF) {
        if (this.setAsEmptyObject) return cF(0), IF({});
        let KF = Array.from(FF),
          {
            target: sF,
            position: AF
          } = cF(this.moreTypes ? 3 : 0);
        this.moreTypes && (sF[AF++] = 212, sF[AF++] = 115, sF[AF++] = 0), IF(KF)
      }
    }, {
      pack(FF, cF, IF) {
        let {
          target: KF,
          position: sF
        } = cF(this.moreTypes ? 3 : 0);
        this.moreTypes && (KF[sF++] = 212, KF[sF++] = 101, KF[sF++] = 0), IF([FF.name, FF.message, FF.cause])
      }
    }, {
      pack(FF, cF, IF) {
        let {
          target: KF,
          position: sF
        } = cF(this.moreTypes ? 3 : 0);
        this.moreTypes && (KF[sF++] = 212, KF[sF++] = 120, KF[sF++] = 0), IF([FF.source, FF.flags])
      }
    }, {
      pack(FF, cF) {
        this.moreTypes ? dc(FF, 16, cF) : Xc(tc ? Buffer.from(FF) : new Uint8Array(FF), cF)
      }
    }, {
      pack(FF, cF) {
        let IF = FF.constructor;
        IF !== pc && this.moreTypes ? dc(FF, Ic.indexOf(IF.name), cF) : Xc(FF, cF)
      }
    }, {
      pack(FF, cF) {
        let {
          target: IF,
          position: KF
        } = cF(1);
        IF[KF] = 193
      }
    }];
    let Uc = new Tc({
      useRecords: !1
    });
    const hc = Uc.pack,
      mc = Uc.pack,
      nc = Tc,
      {
        NEVER: Zc,
        ALWAYS: jc,
        DECIMAL_ROUND: Nc,
        DECIMAL_FIT: wc
      } = Qc,
      Ec = 512,
      gc = 1024,
      Wc = 2048;
    const vc = function(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!FF || "object" !== typeof FF) throw new Error("first argument must be an Iterable, Async Iterable, Iterator, Async Iterator, or a promise");
        const IF = new LF(cF);
        let KF;
        const sF = FF => {
          let cF;
          KF && (FF = Buffer.concat([KF, FF]), KF = void 0);
          try {
            cF = IF.unpackMultiple(FF)
          } catch (sF) {
            if (!sF.incomplete) throw sF;
            KF = FF.slice(sF.lastPosition), cF = sF.values
          }
          return cF
        };
        return "function" === typeof FF[Symbol.iterator] ? function*() {
          for (const cF of FF) yield* sF(cF)
        }() : "function" === typeof FF[Symbol.asyncIterator] ? async function*() {
          for await (const cF of FF) yield* sF(cF)
        }(): void 0
      },
      FI = function(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (FF && "object" === typeof FF) {
          if ("function" === typeof FF[Symbol.iterator]) return function*(FF, cF) {
            const IF = new Tc(cF);
            for (const KF of FF) yield IF.pack(KF)
          }(FF, cF);
          if ("function" === typeof FF.then || "function" === typeof FF[Symbol.asyncIterator]) return async function*(FF, cF) {
            const IF = new Tc(cF);
            for await (const KF of FF) yield IF.pack(KF)
          }(FF, cF);
          throw new Error("first argument must be an Iterable, Async Iterable, Iterator, Async Iterator, or a Promise")
        }
        throw new Error("first argument must be an Iterable, Async Iterable, or a Promise for an Async Iterable")
      },
      cI = !1,
      II = !0
  },
  11155: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      $changes: () => zF,
      $childType: () => BF,
      $decoder: () => rF,
      $deleteByIndex: () => QF,
      $encoder: () => oF,
      $filter: () => GF,
      $getByIndex: () => kF,
      $numFields: () => DF,
      $refId: () => iF,
      $track: () => bF,
      $values: () => RF,
      ArraySchema: () => IK,
      Callbacks: () => Is,
      ChangeTree: () => xI,
      CollectionSchema: () => AK,
      Decoder: () => NK,
      Encoder: () => mK,
      FieldBuilder: () => bK,
      MapSchema: () => sK,
      Metadata: () => Nc,
      OPERATION: () => sF,
      Reflection: () => WK,
      ReflectionField: () => EK,
      ReflectionType: () => gK,
      Root: () => aK,
      Schema: () => CK,
      SetSchema: () => uK,
      StateCallbackStrategy: () => cs,
      StateView: () => XK,
      StreamSchema: () => iK,
      TypeContext: () => Oc,
      createPool: () => ss,
      decode: () => Vc,
      decodeKeyValueOperation: () => EI,
      decodeSchemaOperation: () => wI,
      defineCustomTypes: () => fc,
      defineTypes: () => eK,
      deprecated: () => fK,
      dumpChanges: () => LK,
      encode: () => cc,
      encodeArray: () => lI,
      encodeIndexedEntry: () => XI,
      encodeKeyValueOperation: () => yI,
      encodeMapEntry: () => dI,
      encodeSchemaOperation: () => TI,
      qY: () => zK,
      fullStateOnly: () => VK,
      getDecoderStateCallbacks: () => vK,
      getEncodeDescriptor: () => FI,
      getRawChangesCallback: () => Fs,
      isBuilder: () => oK,
      patchOnly: () => SK,
      registerType: () => pc,
      schema: () => DK,
      t: () => QK,
      type: () => tK,
      unreliable: () => JK,
      view: () => BK
    });
    const KF = 255;
    var sF;

    function AF(FF) {
      Object.defineProperty(FF, Symbol.metadata, {
        value: void 0,
        writable: !0,
        configurable: !0,
        enumerable: !1
      })
    }! function(FF) {
      FF[FF.ADD = 128] = "ADD", FF[FF.REPLACE = 0] = "REPLACE", FF[FF.DELETE = 64] = "DELETE", FF[FF.DELETE_AND_MOVE = 96] = "DELETE_AND_MOVE", FF[FF.MOVE_AND_ADD = 160] = "MOVE_AND_ADD", FF[FF.DELETE_AND_ADD = 192] = "DELETE_AND_ADD", FF[FF.CLEAR = 10] = "CLEAR", FF[FF.REVERSE = 15] = "REVERSE", FF[FF.MOVE = 32] = "MOVE", FF[FF.DELETE_BY_REFID = 33] = "DELETE_BY_REFID", FF[FF.ADD_BY_REFID = 129] = "ADD_BY_REFID"
    }(sF || (sF = {})), Symbol.metadata ??= Symbol.for("Symbol.metadata");
    const uF = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof global ? global : "undefined" !== typeof self ? self : "undefined" !== typeof window ? window : {};
    if ("function" === typeof Symbol && "function" !== typeof Symbol.for) {
      const FF = "colyseus.symbolRegistry",
        cF = uF[FF] || (uF[FF] = Object.create(null));
      Symbol.for = function(FF) {
        return cF[FF] || (cF[FF] = Symbol(FF))
      }, Symbol.keyFor = function(FF) {
        for (const IF in cF)
          if (cF[IF] === FF) return IF
      }
    }
    const iF = Symbol.for("$refId"),
      bF = "~track",
      oF = "~encoder",
      rF = "~decoder",
      GF = "~filter",
      kF = "~getByIndex",
      QF = "~deleteByIndex",
      YF = "~resyncPrune",
      zF = Symbol.for("$changes"),
      BF = Symbol.for("$childType"),
      JF = Symbol.for("$proxyTarget"),
      SF = "~onEncodeEnd",
      VF = "~reset",
      tF = "~onDecodeEnd",
      RF = Symbol.for("$values"),
      pF = "~builder",
      fF = "~descriptors",
      MF = "~__encodeDescriptor",
      eF = "~encoders",
      DF = "~__numFields",
      LF = "~__refTypeFieldIndexes",
      CF = "~__viewFieldIndexes",
      xF = "$__fieldIndexesByViewTag",
      aF = "~__unreliableFieldIndexes",
      qF = "~__patchOnlyFieldIndexes",
      PF = "~__fullSyncSkipIndexes",
      TF = "~__fullStateOnlyFieldIndexes",
      dF = "~__streamFieldIndexes",
      XF = "~__streamPriorities";
    let yF;
    try {
      yF = new TextEncoder
    } catch (As) {}
    const lF = new ArrayBuffer(8),
      HF = new Int32Array(lF),
      OF = new Float32Array(lF),
      UF = new Float64Array(lF),
      hF = new BigInt64Array(lF),
      mF = "undefined" !== typeof Buffer && Buffer.byteLength ? Buffer.byteLength : function(FF, cF) {
        for (var IF = 0, KF = 0, sF = 0, AF = FF.length; sF < AF; sF++)(IF = FF.charCodeAt(sF)) < 128 ? KF += 1 : IF < 2048 ? KF += 2 : IF < 55296 || IF >= 57344 ? KF += 3 : (sF++, KF += 4);
        return KF
      };

    function nF(FF, cF, IF) {
      for (var KF = 0, sF = 0, AF = cF.length; sF < AF; sF++)(KF = cF.charCodeAt(sF)) < 128 ? FF[IF.offset++] = KF : KF < 2048 ? (FF[IF.offset] = 192 | KF >> 6, FF[IF.offset + 1] = 128 | 63 & KF, IF.offset += 2) : KF < 55296 || KF >= 57344 ? (FF[IF.offset] = 224 | KF >> 12, FF[IF.offset + 1] = 128 | KF >> 6 & 63, FF[IF.offset + 2] = 128 | 63 & KF, IF.offset += 3) : (sF++, KF = 65536 + ((1023 & KF) << 10 | 1023 & cF.charCodeAt(sF)), FF[IF.offset] = 240 | KF >> 18, FF[IF.offset + 1] = 128 | KF >> 12 & 63, FF[IF.offset + 2] = 128 | KF >> 6 & 63, FF[IF.offset + 3] = 128 | 63 & KF, IF.offset += 4)
    }

    function ZF(FF, cF, IF) {
      FF[IF.offset++] = 255 & cF
    }

    function jF(FF, cF, IF) {
      FF[IF.offset++] = 255 & cF, FF[IF.offset++] = cF >> 8 & 255
    }

    function NF(FF, cF, IF) {
      FF[IF.offset++] = 255 & cF, FF[IF.offset++] = cF >> 8 & 255
    }

    function wF(FF, cF, IF) {
      FF[IF.offset++] = 255 & cF, FF[IF.offset++] = cF >> 8 & 255, FF[IF.offset++] = cF >> 16 & 255, FF[IF.offset++] = cF >> 24 & 255
    }

    function EF(FF, cF, IF) {
      const KF = cF >> 24,
        sF = cF >> 16,
        AF = cF >> 8,
        uF = cF;
      FF[IF.offset++] = 255 & uF, FF[IF.offset++] = 255 & AF, FF[IF.offset++] = 255 & sF, FF[IF.offset++] = 255 & KF
    }

    function gF(FF, cF, IF) {
      const KF = Math.floor(cF / Math.pow(2, 32));
      EF(FF, cF >>> 0, IF), EF(FF, KF, IF)
    }

    function WF(FF, cF, IF) {
      const KF = cF / Math.pow(2, 32) | 0;
      EF(FF, cF >>> 0, IF), EF(FF, KF, IF)
    }

    function vF(FF, cF, IF) {
      OF[0] = cF, wF(FF, HF[0], IF)
    }

    function Fc(FF, cF, IF) {
      UF[0] = cF, wF(FF, HF[0], IF), wF(FF, HF[1], IF)
    }
    const cc = {
        int8: ZF,
        uint8: function(FF, cF, IF) {
          FF[IF.offset++] = 255 & cF
        },
        int16: jF,
        uint16: NF,
        int32: wF,
        uint32: EF,
        int64: gF,
        uint64: WF,
        bigint64: function(FF, cF, IF) {
          hF[0] = BigInt.asIntN(64, cF), wF(FF, HF[0], IF), wF(FF, HF[1], IF)
        },
        biguint64: function(FF, cF, IF) {
          hF[0] = BigInt.asIntN(64, cF), wF(FF, HF[0], IF), wF(FF, HF[1], IF)
        },
        float32: vF,
        float64: Fc,
        boolean: function(FF, cF, IF) {
          FF[IF.offset++] = cF ? 1 : 0
        },
        string: function(FF, cF, IF) {
          cF || (cF = "");
          let KF = mF(cF, "utf8"),
            sF = 0;
          if (KF < 32) FF[IF.offset++] = 160 | KF, sF = 1;
          else if (KF < 256) FF[IF.offset++] = 217, FF[IF.offset++] = KF, sF = 2;
          else if (KF < 65536) FF[IF.offset++] = 218, NF(FF, KF, IF), sF = 3;
          else {
            if (!(KF < 4294967296)) throw new Error("String too long");
            FF[IF.offset++] = 219, EF(FF, KF, IF), sF = 5
          }
          return nF(FF, cF, IF), sF + KF
        },
        number: function FF(cF, IF, KF) {
          return isNaN(IF) ? FF(cF, 0, KF) : isFinite(IF) ? IF !== (0 | IF) ? Math.abs(IF) <= 34028235e31 && (OF[0] = IF, Math.abs(Math.abs(OF[0]) - Math.abs(IF)) < 1e-4) ? (cF[KF.offset++] = 202, vF(cF, IF, KF), 5) : (cF[KF.offset++] = 203, Fc(cF, IF, KF), 9) : IF >= 0 ? IF < 128 ? (cF[KF.offset++] = 255 & IF, 1) : IF < 256 ? (cF[KF.offset++] = 204, cF[KF.offset++] = 255 & IF, 2) : IF < 65536 ? (cF[KF.offset++] = 205, NF(cF, IF, KF), 3) : IF < 4294967296 ? (cF[KF.offset++] = 206, EF(cF, IF, KF), 5) : (cF[KF.offset++] = 207, WF(cF, IF, KF), 9) : IF >= -32 ? (cF[KF.offset++] = 224 | IF + 32, 1) : IF >= -128 ? (cF[KF.offset++] = 208, ZF(cF, IF, KF), 2) : IF >= -32768 ? (cF[KF.offset++] = 209, jF(cF, IF, KF), 3) : IF >= -2147483648 ? (cF[KF.offset++] = 210, wF(cF, IF, KF), 5) : (cF[KF.offset++] = 211, gF(cF, IF, KF), 9) : FF(cF, IF > 0 ? Number.MAX_SAFE_INTEGER : -Number.MAX_SAFE_INTEGER, KF)
        },
        utf8Write: nF,
        utf8Length: mF
      },
      Ic = new ArrayBuffer(8),
      Kc = new Int32Array(Ic),
      sc = new Float32Array(Ic),
      Ac = new Float64Array(Ic),
      uc = new BigUint64Array(Ic),
      ic = new BigInt64Array(Ic);

    function bc(FF, cF, IF) {
      IF > FF.length - cF.offset && (IF = FF.length - cF.offset);
      for (var KF = "", sF = 0, AF = cF.offset, uF = cF.offset + IF; AF < uF; AF++) {
        var iF = FF[AF];
        if (0 !== (128 & iF))
          if (192 !== (224 & iF))
            if (224 !== (240 & iF)) {
              if (240 !== (248 & iF)) {
                console.error("decode.utf8Read(): Invalid byte " + iF + " at offset " + AF + ". Skip to end of string: " + (cF.offset + IF));
                break
              }(sF = (7 & iF) << 18 | (63 & FF[++AF]) << 12 | (63 & FF[++AF]) << 6 | 63 & FF[++AF]) >= 65536 ? (sF -= 65536, KF += String.fromCharCode(55296 + (sF >>> 10), 56320 + (1023 & sF))) : KF += String.fromCharCode(sF)
            } else KF += String.fromCharCode((15 & iF) << 12 | (63 & FF[++AF]) << 6 | 63 & FF[++AF]);
        else KF += String.fromCharCode((31 & iF) << 6 | 63 & FF[++AF]);
        else KF += String.fromCharCode(iF)
      }
      return cF.offset += IF, KF
    }

    function oc(FF, cF) {
      return rc(FF, cF) << 24 >> 24
    }

    function rc(FF, cF) {
      return FF[cF.offset++]
    }

    function Gc(FF, cF) {
      return kc(FF, cF) << 16 >> 16
    }

    function kc(FF, cF) {
      return FF[cF.offset++] | FF[cF.offset++] << 8
    }

    function Qc(FF, cF) {
      return FF[cF.offset++] | FF[cF.offset++] << 8 | FF[cF.offset++] << 16 | FF[cF.offset++] << 24
    }

    function Yc(FF, cF) {
      return Qc(FF, cF) >>> 0
    }

    function zc(FF, cF) {
      return Kc[0] = Qc(FF, cF), sc[0]
    }

    function Bc(FF, cF) {
      return Kc[0] = Qc(FF, cF), Kc[1] = Qc(FF, cF), Ac[0]
    }

    function Jc(FF, cF) {
      const IF = Yc(FF, cF);
      return Qc(FF, cF) * Math.pow(2, 32) + IF
    }

    function Sc(FF, cF) {
      const IF = Yc(FF, cF);
      return Yc(FF, cF) * Math.pow(2, 32) + IF
    }
    const Vc = {
        utf8Read: bc,
        int8: oc,
        uint8: rc,
        int16: Gc,
        uint16: kc,
        int32: Qc,
        uint32: Yc,
        float32: zc,
        float64: Bc,
        int64: Jc,
        uint64: Sc,
        bigint64: function(FF, cF) {
          return Kc[0] = Qc(FF, cF), Kc[1] = Qc(FF, cF), ic[0]
        },
        biguint64: function(FF, cF) {
          return Kc[0] = Qc(FF, cF), Kc[1] = Qc(FF, cF), uc[0]
        },
        boolean: function(FF, cF) {
          return rc(FF, cF) > 0
        },
        string: function(FF, cF) {
          const IF = FF[cF.offset++];
          let KF;
          return IF < 192 ? KF = 31 & IF : 217 === IF ? KF = rc(FF, cF) : 218 === IF ? KF = kc(FF, cF) : 219 === IF && (KF = Yc(FF, cF)), bc(FF, cF, KF)
        },
        number: function(FF, cF) {
          const IF = FF[cF.offset++];
          return IF < 128 ? IF : 202 === IF ? zc(FF, cF) : 203 === IF ? Bc(FF, cF) : 204 === IF ? rc(FF, cF) : 205 === IF ? kc(FF, cF) : 206 === IF ? Yc(FF, cF) : 207 === IF ? Sc(FF, cF) : 208 === IF ? oc(FF, cF) : 209 === IF ? Gc(FF, cF) : 210 === IF ? Qc(FF, cF) : 211 === IF ? Jc(FF, cF) : IF > 223 ? -1 * (255 - IF + 1) : void 0
        },
        stringCheck: function(FF, cF) {
          const IF = FF[cF.offset];
          return IF < 192 && IF > 160 || 217 === IF || 218 === IF || 219 === IF
        }
      },
      tc = {},
      Rc = new Map;

    function pc(FF, cF) {
      cF.constructor && (Object.prototype.hasOwnProperty.call(cF, "constructor") && null == cF.constructor[Symbol.metadata] && AF(cF.constructor), Rc.set(cF.constructor, FF), tc[FF] = cF), cF.encode && (cc[FF] = cF.encode), cF.decode && (Vc[FF] = cF.decode)
    }

    function fc(FF) {
      for (const cF in FF) pc(cF, FF[cF]);
      return FF => tK(FF)
    }
    const Mc = "ArraySchema does not support streaming \u2014 positional ops (splice / unshift / reverse) shift subsequent indexes, so holding ADDs back for a later tick under `maxPerTick` would desync the decoder. Use `t.stream(X)` (stable monotonic positions) or `t.map(X).stream()` (stable keys) instead.";

    function ec() {
      return {
        pendingByView: new Map,
        sentByView: new Map,
        broadcastPending: new Set,
        sentBroadcast: new Set,
        broadcastDeletes: new Set,
        maxPerTick: 32
      }
    }

    function Dc(FF) {
      return FF._stream ??= ec()
    }

    function Lc(FF, cF, IF) {
      0 === cF.activeViews.size && Dc(FF).broadcastPending.add(IF)
    }

    function Cc(FF, cF, IF, KF) {
      const AF = FF._stream;
      if (void 0 === AF) return !0;
      let uF = !1;
      return AF.broadcastPending.delete(KF) ? uF = !0 : AF.sentBroadcast.delete(KF) && AF.broadcastDeletes.add(KF), cF.forEachActiveView((FF => {
        const cF = AF.pendingByView.get(FF.id);
        if (cF?.has(KF)) return cF.delete(KF), void(uF = !0);
        const iF = AF.sentByView.get(FF.id);
        if (iF?.has(KF)) {
          iF.delete(KF);
          let cF = FF.changes.get(IF);
          void 0 === cF && (cF = new Map, FF.changes.set(IF, cF)), cF.set(KF, sF.DELETE)
        }
      })), uF
    }

    function xc(FF, cF) {
      const IF = FF._stream?.pendingByView;
      if (void 0 === IF) return !1;
      for (const [KF, sF] of IF)
        if (sF.size > 0 && void 0 !== cF.activeViews.get(KF)?.deref()) return !0;
      return !1
    }

    function ac(FF) {
      const cF = FF._stream;
      return void 0 !== cF && (cF.broadcastPending.size > 0 || cF.broadcastDeletes.size > 0)
    }

    function qc(FF, cF, IF) {
      const KF = Dc(FF);
      let sF = KF.pendingByView.get(cF);
      void 0 === sF && (sF = new Set, KF.pendingByView.set(cF, sF)), sF.add(IF)
    }

    function Pc(FF, cF) {
      const IF = FF._stream;
      void 0 !== IF && (IF.pendingByView.delete(cF), IF.sentByView.delete(cF), IF.priorityByView?.delete(cF))
    }
    const Tc = {
      8: "uint8",
      16: "uint16",
      32: "uint32"
    };

    function dc(FF) {
      if (null == FF || "object" !== typeof FF) throw new Error("t.quantized(): options object with { min, max } is required.");
      const {
        min: cF,
        max: IF
      } = FF;
      if ("number" !== typeof cF || "number" !== typeof IF || !(IF > cF) || !Number.isFinite(cF) || !Number.isFinite(IF)) throw new Error(`t.quantized(): require finite min < max (got min=${cF}, max=${IF}).`);
      const KF = FF.bits ?? 16;
      if (8 !== KF && 16 !== KF && 32 !== KF) throw new Error(`t.quantized(): bits must be 8, 16 or 32 (got ${KF}).`);
      const sF = FF.mode ?? "clamp";
      if ("clamp" !== sF && "wrap" !== sF) throw new Error(`t.quantized(): mode must be "clamp" or "wrap" (got ${JSON.stringify(sF)}).`);
      const AF = "wrap" === sF,
        uF = Math.pow(2, KF);
      return {
        min: cF,
        max: IF,
        bits: KF,
        wrap: AF,
        wire: Tc[KF],
        range: IF - cF,
        span: AF ? uF : cF === -IF ? uF - 2 : uF - 1
      }
    }

    function Xc(FF) {
      return null !== FF && "object" === typeof FF && void 0 !== FF.quantized
    }

    function yc(FF, cF) {
      if (FF.wrap) {
        if (!Number.isFinite(cF)) return 0;
        const IF = FF.range;
        let KF = (cF - FF.min) % IF;
        KF < 0 && (KF += IF);
        const sF = FF.span;
        return Math.floor(KF / IF * sF + .5) % sF
      }
      if (cF !== cF) return 0;
      const IF = cF < FF.min ? FF.min : cF > FF.max ? FF.max : cF;
      return Math.floor((IF - FF.min) / FF.range * FF.span + .5)
    }

    function lc(FF, cF) {
      return FF.min + cF / FF.span * FF.range
    }

    function Hc(FF) {
      const cF = cc[FF.wire];
      return (IF, KF, sF) => cF(IF, yc(FF, KF), sF)
    }
    class Oc {
      types = {};
      schemas = new Map;
      hasFilters = !1;
      static inheritedTypes = new WeakMap;
      static cachedContexts = new WeakMap;
      static register(FF) {
        const cF = Object.getPrototypeOf(FF);
        if (cF !== CK) {
          let IF = Oc.inheritedTypes.get(cF);
          IF || (IF = new Set, Oc.inheritedTypes.set(cF, IF)), IF.add(FF)
        }
      }
      static cache(FF) {
        let cF = Oc.cachedContexts.get(FF);
        return cF || (cF = new Oc(FF), Oc.cachedContexts.set(FF, cF)), cF
      }
      constructor(FF) {
        FF && this.discoverTypes(FF)
      }
      has(FF) {
        return this.schemas.has(FF)
      }
      get(FF) {
        return this.types[FF]
      }
      add(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.schemas.size;
        return !this.schemas.has(FF) && (this.types[cF] = FF, null == FF[Symbol.metadata] && Nc.initialize(FF), this.schemas.set(FF, cF), !0)
      }
      getTypeId(FF) {
        return this.schemas.get(FF)
      }
      discoverTypes(FF) {
        if (!this.add(FF)) return;
        Oc.inheritedTypes.get(FF)?.forEach((FF => {
          this.discoverTypes(FF)
        }));
        let cF = FF;
        for (;
          (cF = Object.getPrototypeOf(cF)) && cF !== CK && cF !== Function.prototype;) this.discoverTypes(cF);
        const IF = FF[Symbol.metadata];
        (IF[CF] || IF[dF]) && (this.hasFilters = !0);
        for (const KF in IF) {
          const FF = IF[KF].type;
          if ("string" !== typeof FF && !Xc(FF))
            if ("function" === typeof FF) this.discoverTypes(FF);
            else {
              const cF = Object.values(FF)[0];
              if ("string" === typeof cF) continue;
              this.discoverTypes(cF)
            }
        }
      }
      debug() {
        return `TypeContext ->\n\tSchema types: ${this.schemas.size}\n\thasFilters: ${this.hasFilters}`
      }
    }

    function Uc(FF) {
      const cF = mc(FF);
      return cF ? {
        complexTypeKlass: tc[cF],
        childType: FF[cF]
      } : {
        complexTypeKlass: !1,
        childType: FF
      }
    }

    function hc(FF, cF) {
      const IF = nc(FF),
        KF = mc(IF),
        sF = KF && mc(IF[KF]);
      if (sF) throw new Error(`${cF?`${cF}: `:""}@colyseus/schema: nested collections are not supported ("${KF}" of "${sF}"). Collections can only hold primitive types or Schema classes, wrap the inner ${sF} in a Schema class.`);
      return IF
    }

    function mc(FF) {
      return "object" === typeof FF && null !== FF ? Object.keys(FF).find((FF => void 0 !== tc[FF])) : void 0
    }

    function nc(FF) {
      if ("object" !== typeof FF || null === FF) return FF;
      if (Array.isArray(FF)) return {
        array: nc(FF[0])
      };
      const cF = function(FF) {
        const cF = Object.keys(FF),
          IF = cF.filter((FF => /\d+/.test(FF)));
        if (IF.length > 0 && IF.length === cF.length / 2 && FF[FF[IF[0]]] == IF[0]) return "number";
        if (cF.length > 0 && cF.every((cF => FF[cF] === cF))) return "string"
      }(FF);
      if (cF) return cF;
      if (Xc(FF)) return "string" === typeof FF.quantized.wire ? FF : {
        quantized: dc(FF.quantized)
      };
      if (void 0 !== FF.type) return nc(FF.type);
      const IF = mc(FF);
      return IF && (FF[IF] = nc(FF[IF])), FF
    }
    const Zc = [LF, aF, qF, PF, TF, dF, eF];

    function jc(FF, cF, IF) {
      FF[cF] || Object.defineProperty(FF, cF, {
        value: [],
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), FF[cF].push(IF)
    }
    const Nc = {
        addField(FF, cF, IF, KF, sF) {
          if (cF >= 63) throw new Error(`Can't define field '${IF}'.\nSchema instances may only have up to 63 fields.`);
          FF[cF] = Object.assign(FF[cF] || {}, {
            type: KF,
            index: cF,
            name: IF
          }), Object.defineProperty(FF, fF, {
            value: FF[fF] || {},
            enumerable: !1,
            configurable: !0
          }), FF[fF][IF] = sF || {
            value: void 0,
            writable: !0,
            enumerable: !0,
            configurable: !0
          }, Object.defineProperty(FF, DF, {
            value: cF,
            enumerable: !1,
            configurable: !0
          }), Object.defineProperty(FF, IF, {
            value: cF,
            enumerable: !1,
            configurable: !0
          }), "string" === typeof FF[cF].type || Xc(FF[cF].type) || (void 0 === FF[LF] && Object.defineProperty(FF, LF, {
            value: [],
            enumerable: !1,
            configurable: !0
          }), FF[LF].push(cF));
          const AF = FF[cF].type;
          if (AF && "object" === typeof AF && void 0 !== AF.stream) {
            if (void 0 !== AF.array) throw new Error(Mc);
            FF[cF].stream = !0, FF[dF] || Object.defineProperty(FF, dF, {
              value: [],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), FF[dF].includes(cF) || FF[dF].push(cF);
            const sF = KF?.priority;
            "function" === typeof sF && Nc.setStreamPriority(FF, IF, sF)
          }
        },
        setTag(FF, cF, IF) {
          const KF = FF[cF];
          if (FF[KF].tag = IF, FF[CF] || (Object.defineProperty(FF, CF, {
              value: [],
              enumerable: !1,
              configurable: !0
            }), Object.defineProperty(FF, xF, {
              value: {},
              enumerable: !1,
              configurable: !0
            })), FF[CF].push(KF), IF < 0) FF[xF][IF] || (FF[xF][IF] = []), FF[xF][IF].push(KF);
          else
            for (let sF = IF; sF > 0; sF &= sF - 1) {
              const cF = sF & -sF;
              FF[xF][cF] || (FF[xF][cF] = []), FF[xF][cF].push(KF)
            }
        },
        setUnreliable(FF, cF) {
          const IF = FF[cF];
          if ("string" !== typeof FF[IF].type) throw new Error(`@unreliable cannot be applied to ref-type field "${cF}". For ref-type fields, mark each primitive sub-field with @unreliable instead. See README "Limitations and best practices".`);
          FF[IF].unreliable = !0, FF[aF] || Object.defineProperty(FF, aF, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), FF[aF].push(IF)
        },
        setPatchOnly(FF, cF) {
          const IF = FF[cF];
          if (FF[IF].fullStateOnly) throw new Error(`field "${cF}" cannot be both patchOnly and fullStateOnly \u2014 those are the only two delivery channels, so the field would never reach a client.`);
          FF[IF].patchOnly = !0, jc(FF, qF, IF), jc(FF, PF, IF)
        },
        setDeprecated(FF, cF) {
          const IF = FF[cF];
          FF[IF].deprecated = !0, jc(FF, PF, IF), Object.defineProperty(FF, IF, {
            value: FF[IF],
            enumerable: !1,
            configurable: !0
          })
        },
        setFullStateOnly(FF, cF) {
          const IF = FF[cF];
          if (FF[IF].patchOnly) throw new Error(`field "${cF}" cannot be both patchOnly and fullStateOnly \u2014 those are the only two delivery channels, so the field would never reach a client.`);
          FF[IF].fullStateOnly = !0, jc(FF, TF, IF)
        },
        setStream(FF, cF) {
          const IF = FF[cF];
          FF[IF].stream = !0, FF[dF] || Object.defineProperty(FF, dF, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), FF[dF].push(IF)
        },
        setStreamPriority(FF, cF, IF) {
          const KF = FF[cF];
          FF[XF] || Object.defineProperty(FF, XF, {
            value: {},
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), FF[XF][KF] = IF
        },
        getStreamPriority: (FF, cF) => FF?.[XF]?.[cF],
        defineField(FF, cF, IF, KF, sF) {
          const AF = hc(sF, `${FF.name}.${KF}`),
            {
              complexTypeKlass: uF,
              childType: iF
            } = Uc(AF);
          Nc.addField(cF, IF, KF, AF, pK(KF, IF, iF, uF)), cF[fF][KF] && Object.defineProperty(FF.prototype, KF, cF[fF][KF]), ("string" === typeof AF || Xc(AF)) && (cF[eF] || Object.defineProperty(cF, eF, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), cF[eF][IF] = "string" === typeof AF ? cc[AF] : Hc(AF.quantized))
        },
        setFields(FF, cF) {
          const IF = FF.prototype.constructor;
          Oc.register(IF);
          const KF = Object.getPrototypeOf(IF),
            sF = KF && KF[Symbol.metadata],
            AF = Nc.initialize(IF);
          IF[bF] || (IF[bF] = CK[bF]), IF[oF] || (IF[oF] = CK[oF]), IF[rF] || (IF[rF] = CK[rF]), IF.prototype.toJSON || (IF.prototype.toJSON = CK.prototype.toJSON);
          let uF = AF[DF] ?? (sF && sF[DF]) ?? -1;
          uF++, AF[eF] || Object.defineProperty(AF, eF, {
            value: sF?.[eF] ? [...sF[eF]] : [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          });
          for (const iF in cF) {
            if (void 0 !== AF[iF]) throw new Error(`@colyseus/schema: Duplicate '${iF}' definition on '${IF.name||"(anonymous)"}'.`);
            Nc.defineField(IF, AF, uF, iF, cF[iF]), uF++
          }
          return FF
        },
        isDeprecated: (FF, cF) => !0 === FF[cF].deprecated,
        initialize(FF) {
          const cF = Object.getPrototypeOf(FF),
            IF = cF[Symbol.metadata];
          let KF = FF[Symbol.metadata] ?? Object.create(null);
          if (cF !== CK && KF === IF && (KF = Object.create(null), IF)) {
            Object.setPrototypeOf(KF, IF), Object.defineProperty(KF, DF, {
              value: IF[DF],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), void 0 !== IF[CF] && (Object.defineProperty(KF, CF, {
              value: [...IF[CF]],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), Object.defineProperty(KF, xF, {
              value: {
                ...IF[xF]
              },
              enumerable: !1,
              configurable: !0,
              writable: !0
            }));
            for (const FF of Zc) {
              const cF = IF[FF];
              void 0 !== cF && Object.defineProperty(KF, FF, {
                value: [...cF],
                enumerable: !1,
                configurable: !0,
                writable: !0
              })
            }
            Object.defineProperty(KF, fF, {
              value: {
                ...IF[fF]
              },
              enumerable: !1,
              configurable: !0,
              writable: !0
            })
          }
          return Object.defineProperty(FF, Symbol.metadata, {
            value: KF,
            writable: !1,
            configurable: !0
          }), KF
        },
        isValidInstance: FF => FF.constructor[Symbol.metadata] && Object.prototype.hasOwnProperty.call(FF.constructor[Symbol.metadata], DF),
        getFields(FF) {
          const cF = FF[Symbol.metadata],
            IF = {};
          for (let KF = 0; KF <= cF[DF]; KF++) IF[cF[KF].name] = cF[KF].type;
          return IF
        },
        hasViewTagAtIndex: (FF, cF) => FF?.[CF]?.includes(cF),
        hasUnreliableAtIndex: (FF, cF) => FF?.[aF]?.includes(cF),
        hasPatchOnlyAtIndex: (FF, cF) => FF?.[qF]?.includes(cF),
        hasFullStateOnlyAtIndex: (FF, cF) => FF?.[TF]?.includes(cF),
        hasStreamAtIndex: (FF, cF) => FF?.[dF]?.includes(cF)
      },
      wc = (FF, cF, IF) => FF(cF, IF);
    class Ec {
      dirtyLow = 0;
      dirtyHigh = 0;
      ops;
      constructor(FF) {
        this.ops = new Uint8Array(Math.max(FF + 1, 1))
      }
      record(FF, cF) {
        const IF = this.ops[FF];
        0 === IF ? this.ops[FF] = cF : (IF === sF.DELETE || IF === sF.ADD && cF === sF.DELETE_AND_ADD) && (this.ops[FF] = sF.DELETE_AND_ADD), FF < 32 ? this.dirtyLow |= 1 << FF : this.dirtyHigh |= 1 << FF - 32
      }
      recordDelete(FF, cF) {
        this.ops[FF] = cF, FF < 32 ? this.dirtyLow |= 1 << FF : this.dirtyHigh |= 1 << FF - 32
      }
      recordRaw(FF, cF) {
        this.record(FF, cF)
      }
      operationAt(FF) {
        const cF = this.ops[FF];
        return 0 === cF ? void 0 : cF
      }
      setOperationAt(FF, cF) {
        this.ops[FF] = cF
      }
      forEach(FF) {
        this.forEachWithCtx(FF, wc)
      }
      forEachWithCtx(FF, cF) {
        let IF = this.dirtyLow,
          KF = this.dirtyHigh;
        const sF = this.ops;
        for (; 0 !== IF;) {
          const KF = IF & -IF,
            AF = 31 - Math.clz32(KF);
          IF ^= KF, cF(FF, AF, sF[AF])
        }
        for (; 0 !== KF;) {
          const IF = KF & -KF,
            AF = 31 - Math.clz32(IF) + 32;
          KF ^= IF, cF(FF, AF, sF[AF])
        }
      }
      size() {
        return Wc(this.dirtyLow) + Wc(this.dirtyHigh)
      }
      has() {
        return 0 !== (this.dirtyLow | this.dirtyHigh)
      }
      reset() {
        this.dirtyLow = 0, this.dirtyHigh = 0, this.ops.fill(0)
      }
    }
    class gc {
      Az = new Map;
      pureOps = [];
      record(FF, cF) {
        const IF = this.Az.get(FF);
        void 0 === IF ? this.Az.set(FF, cF) : (IF === sF.DELETE || IF === sF.ADD && cF === sF.DELETE_AND_ADD) && this.Az.set(FF, sF.DELETE_AND_ADD)
      }
      recordDelete(FF, cF) {
        this.Az.set(FF, cF)
      }
      recordRaw(FF, cF) {
        this.Az.set(FF, cF)
      }
      recordPure(FF) {
        this.pureOps.push([this.Az.size, FF])
      }
      operationAt(FF) {
        return this.Az.get(FF)
      }
      setOperationAt(FF, cF) {
        this.Az.has(FF) && this.Az.set(FF, cF)
      }
      forEach(FF) {
        this.forEachWithCtx(FF, wc)
      }
      forEachWithCtx(FF, cF) {
        const IF = this.pureOps;
        if (IF.length > 0) {
          let KF = 0,
            sF = 0;
          for (const [AF, uF] of this.Az) {
            for (; KF < IF.length && IF[KF][0] <= sF;) {
              const sF = IF[KF++][1];
              cF(FF, -sF, sF)
            }
            cF(FF, AF, uF), sF++
          }
          for (; KF < IF.length;) {
            const sF = IF[KF++][1];
            cF(FF, -sF, sF)
          }
        } else
          for (const [KF, sF] of this.Az) cF(FF, KF, sF)
      }
      size() {
        return this.Az.size + this.pureOps.length
      }
      has() {
        return this.Az.size > 0 || this.pureOps.length > 0
      }
      reset() {
        this.Az.clear(), this.pureOps.length = 0
      }
      shift(FF) {
        const cF = new Map;
        for (const [IF, KF] of this.Az) cF.set(IF + FF, KF);
        this.Az = cF
      }
    }

    function Wc(FF) {
      return 16843009 * ((FF = (858993459 & (FF -= FF >>> 1 & 1431655765)) + (FF >>> 2 & 858993459)) + (FF >>> 4) & 252645135) >>> 24
    }

    function vc(FF) {
      if (void 0 === FF) return 0;
      let cF = 0;
      for (let IF = 0, KF = FF.length; IF < KF; IF++) {
        const KF = FF[IF];
        KF < 32 && (cF |= 1 << KF)
      }
      return cF
    }

    function FI(FF) {
      const cF = FF.constructor;
      if (Object.prototype.hasOwnProperty.call(cF, MF)) return cF[MF];
      const IF = cF[Symbol.metadata],
        KF = Nc.isValidInstance(FF),
        sF = (IF?.[CF]?.length ?? 0) > 0,
        AF = function(FF) {
          const cF = [],
            IF = [],
            KF = [],
            sF = [],
            AF = FF?.[DF];
          if (void 0 === AF) return {
            names: cF,
            types: IF,
            tags: KF,
            encoders: sF
          };
          const uF = FF[eF];
          for (let iF = 0; iF <= AF; iF++) {
            const AF = FF[iF];
            void 0 !== AF ? (cF[iF] = AF.name, IF[iF] = AF.type, KF[iF] = AF.tag, sF[iF] = uF?.[iF]) : (cF[iF] = void 0, IF[iF] = void 0, KF[iF] = void 0, sF[iF] = void 0)
          }
          return {
            names: cF,
            types: IF,
            tags: KF,
            encoders: sF
          }
        }(IF),
        uF = KF && !sF ? void 0 : cF[GF],
        iF = {
          encoder: cF[oF],
          filter: uF,
          metadata: IF,
          isSchema: KF,
          filterBitmask: KF ? vc(IF?.[CF]) : 0,
          hasAnyFullStateOnly: (IF?.[TF]?.length ?? 0) > 0,
          hasAnyUnreliable: (IF?.[aF]?.length ?? 0) > 0,
          hasAnyStream: (IF?.[dF]?.length ?? 0) > 0,
          hasAnyView: sF,
          fullStateOnlyBitmask: vc(IF?.[TF]),
          unreliableBitmask: vc(IF?.[aF]),
          streamBitmask: vc(IF?.[dF]),
          names: AF.names,
          types: AF.types,
          tags: AF.tags,
          encoders: AF.encoders
        };
      return Object.defineProperty(cF, MF, {
        value: iF,
        enumerable: !1,
        writable: !0,
        configurable: !0
      }), iF
    }

    function cI(FF, cF) {
      if (void 0 !== FF.parentRef && cF(FF.parentRef, FF._parentIndex)) return !0;
      for (let IF = FF.extraParents; void 0 !== IF; IF = IF.next)
        if (cF(IF.ref, IF.index)) return !0;
      return !1
    }
    const II = (FF, cF) => {
        FF.isFieldUnreliable(cF) ? FF.ensureUnreliableRecorder().record(cF, sF.ADD) : FF.record(cF, sF.ADD)
      },
      KI = (FF, cF) => FF(cF);

    function sI(FF, cF, IF) {
      const KF = FF.refTarget;
      if (void 0 !== KF[BF]) {
        if (FF.isPatchOnly) return;
        if (Array.isArray(KF.items)) {
          const FF = KF.items;
          for (let KF = 0, sF = FF.length; KF < sF; KF++) void 0 !== FF[KF] && IF(cF, KF)
        } else if (void 0 !== KF.journal)
          for (const [FF, sF] of KF.journal.keyByIndex) KF.$items.has(sF) && IF(cF, FF);
        else if (void 0 !== KF.$items)
          for (const FF of KF.$items.keys()) IF(cF, FF)
      } else {
        const sF = FF.metadata;
        if (!sF) return;
        const AF = sF[DF] ?? -1,
          uF = sF[PF],
          iF = FF.encDescriptor.names;
        for (let FF = 0; FF <= AF; FF++) {
          const sF = iF[FF];
          if (void 0 === sF) continue;
          if (uF && uF.includes(FF)) continue;
          const AF = KF[sF];
          void 0 !== AF && null !== AF && IF(cF, FF)
        }
      }
    }

    function AI(FF, cF, IF, KF) {
      ! function(FF, cF, IF) {
        if (!cF) return;
        const KF = cF[zF],
          sF = !KF._isSchema;
        let AF;
        sF ? (cF = KF.parent, IF = KF.parentIndex, AF = cF?.[zF].metadata) : AF = KF.metadata;
        const uF = (AF?.[qF]?.includes(IF) ? MI : 0) | (AF?.[TF]?.includes(IF) ? eI : 0),
          iF = KF.flags & CI | uF,
          bF = FF.flags;
        FF.flags = bF | iF;
        iF & ~bF & eI && (FF.reset(), FF.unreliableRecorder?.reset());
        const oF = FF.root?.types;
        if (!oF?.hasFilters) return;
        const rF = AF?.[CF]?.includes(IF) ?? !1,
          GF = AF?.[dF]?.includes(IF) ?? !1,
          kF = KF.isFiltered || rF || GF;
        if (FF.isFiltered = kF, GF && !sF) {
          FF.isStreamCollection = !0;
          const cF = Dc(FF.ref);
          if (void 0 === cF.priority) {
            const FF = Nc.getStreamPriority(AF, IF);
            void 0 !== FF && (cF.priority = FF)
          }
          FF.root?.registerStream(FF.ref)
        }
        if (kF) {
          const cF = iI(FF);
          FF.isVisibilitySharedWithParent = KF.isFiltered && cF && !GF && (!rF || sF && AF[IF].tag !== YK)
        }
      }(FF, cF, IF), FF.isFullStateOnly || (FF.has() && FF.root?.enqueueChangeTree(FF), FF.unreliableRecorder?.has() && FF.root?.enqueueUnreliable(FF), FF.has() || FF.unreliableRecorder?.has() || FF.root?.enqueueChangeTree(FF))
    }

    function uI(FF) {
      const cF = FF.pendingFilterRefresh;
      for (let IF = 0; IF < cF.length; IF++) {
        const FF = cF[IF];
        0 !== (FF.flags & LI) && bI(FF)
      }
      cF.length = 0
    }

    function iI(FF) {
      return FF._isSchema || "string" !== typeof FF.refTarget[BF]
    }

    function bI(FF) {
      FF.flags &= ~LI;
      const cF = FF.root;
      if (void 0 === cF || void 0 === FF.parentRef) return;
      const IF = iI(FF);
      let KF = QI(FF, FF.parentRef, FF._parentIndex, IF);
      for (let AF = FF.extraParents; void 0 !== AF && KF !== kI; AF = AF.next) KF |= QI(FF, AF.ref, AF.index, IF);
      if (0 === KF) return;
      FF.isVisibilitySharedWithParent = 0 !== (KF & GI);
      const sF = 0 === (KF & rI);
      sF !== FF.isFiltered && (FF.isFiltered = sF, sF || FF.isFullStateOnly || (FF.forEachLiveWithCtx(FF, II), FF.has() && cF.enqueueChangeTree(FF), FF.unreliableRecorder?.has() && cF.enqueueUnreliable(FF)), FF.forEachChildWithCtx(FF, YI))
    }
    const oI = 1,
      rI = 2,
      GI = 4,
      kI = oI | rI | GI;

    function QI(FF, cF, IF, KF) {
      const sF = cF[zF];
      if (sF.root !== FF.root || ! function(FF, cF, IF) {
          const KF = cF.refTarget;
          if (cF.isArray) {
            const cF = KF.items,
              sF = cF[IF];
            if (void 0 !== sF && sF[zF] === FF) return !0;
            for (let IF = 0, KF = cF.length; IF < KF; IF++) {
              const KF = cF[IF];
              if (void 0 !== KF && KF[zF] === FF) return !0
            }
            return !1
          }
          const sF = cF.getValue(IF);
          return void 0 !== sF && sF[zF] === FF
        }(FF, sF, IF)) return 0;
      sF.flags & LI && bI(sF);
      let AF = oI;
      if (sF._isSchema) {
        void 0 !== sF.encDescriptor.tags[IF] || sF.isFieldStream(IF) || (sF.isFiltered ? KF && (AF |= GI) : AF |= rI)
      } else if (sF.isFiltered) {
        if (KF && !sF.isStreamCollection) {
          const FF = sF.parent?.[zF];
          (FF?._isSchema ? FF.encDescriptor.tags[sF.parentIndex] : void 0) !== YK && (AF |= GI)
        }
      } else AF |= rI;
      return AF
    }
    const YI = (FF, cF, IF) => {
      bI(cF)
    };

    function zI(FF, cF, IF, KF) {
      if (FF.addParent(cF, KF), !IF) return;
      const sF = IF.add(FF);
      IF !== FF.root && (FF.root = IF, AI(FF, cF, KF));
      const AF = cF?.[zF];
      if (void 0 !== AF && void 0 !== AF.subscribedViews && void 0 !== cF[BF] && function(FF, cF, IF, KF) {
          const sF = FF.subscribedViews;
          if (void 0 === sF) return;
          const AF = FF.isStreamCollection,
            uF = AF ? FF.ref : void 0,
            iF = AF ? void 0 : IF[zF];
          for (let bF = 0, oF = sF.length; bF < oF; bF++) {
            let FF = sF[bF];
            for (; 0 !== FF;) {
              const IF = FF & -FF;
              FF ^= IF;
              const oF = 32 * bF + (31 - Math.clz32(IF)),
                rF = KF.activeViews.get(oF),
                GF = rF?.deref();
              void 0 !== GF ? AF ? qc(uF, oF, cF) : void 0 !== iF && GF.markVisible(iF) : sF[bF] &= ~IF
            }
          }
        }(AF, KF, FF.ref, IF), sF) {
        let cF = VI[tI];
        void 0 === cF && (cF = {
          parentRef: void 0,
          root: void 0
        }, VI[tI] = cF), cF.parentRef = FF.ref, cF.root = IF, tI++, JI(FF, cF, RI), tI--
      }
    }

    function BI(FF, cF, IF) {
      FF(cF, IF)
    }

    function JI(FF, cF, IF) {
      const KF = FF.refTarget;
      if (KF[BF]) {
        if ("string" !== typeof KF[BF]) {
          const FF = KF.items;
          if (void 0 !== FF)
            for (let KF = 0, sF = FF.length; KF < sF; KF++) {
              const sF = FF[KF];
              sF && IF(cF, sF[zF], KF)
            } else {
              const FF = KF.$items,
                sF = KF._collectionIndexes;
              for (const KF of FF.keys()) {
                const AF = FF.get(KF);
                AF && IF(cF, AF[zF], sF?.[KF] ?? KF)
              }
            }
        }
      } else {
        const sF = FF.metadata,
          AF = sF?.[LF];
        if (!AF) return;
        const uF = FF.encDescriptor.names;
        for (let FF = 0, iF = AF.length; FF < iF; FF++) {
          const sF = AF[FF],
            iF = KF[uF[sF]];
          iF && IF(cF, iF[zF], sF)
        }
      }
    }

    function SI(FF, cF, IF) {
      cF.root !== FF ? cF.setRoot(FF) : FF.add(cF)
    }
    const VI = [];
    let tI = 0;

    function RI(FF, cF, IF) {
      if (cF.root === FF.root) return FF.root.add(cF), void FF.root.moveNextToParent(cF);
      cF.setParent(FF.parentRef, FF.root, IF)
    }

    function pI(FF, cF, IF) {
      const KF = (3 & IF) << 3;
      return IF < 4 ? FF >>> KF & 255 : cF >>> KF & 255
    }
    const fI = (FF, cF, IF) => FF(cF, IF);
    const MI = 16,
      eI = 32,
      DI = 128,
      LI = 256,
      CI = MI | eI;
    class xI {
      ref;
      refTarget;
      get isArray() {
        return this.refTarget !== this.ref
      }
      metadata;
      encDescriptor;
      root;
      parentRef;
      _parentIndex;
      extraParents;
      flags = 4;
      refCount = 0;
      _fullSyncGen = 0;
      _isSchema = !1;
      dirtyLow = 0;
      dirtyHigh = 0;
      opsLow = 0;
      opsHigh = 0;
      ops;
      collDirty;
      collPureOps;
      unreliableRecorder;
      paused = !1;
      changesNode;
      unreliableChangesNode;
      visibleViews;
      tagViews;
      subscribedViews;
      get isFiltered() {
        return 0 !== (1 & this.flags)
      }
      set isFiltered(FF) {
        this.flags = FF ? 1 | this.flags : -2 & this.flags
      }
      get isVisibilitySharedWithParent() {
        return 0 !== (2 & this.flags)
      }
      set isVisibilitySharedWithParent(FF) {
        this.flags = FF ? 2 | this.flags : -3 & this.flags
      }
      get isNew() {
        return 0 !== (4 & this.flags)
      }
      set isNew(FF) {
        this.flags = FF ? 4 | this.flags : -5 & this.flags
      }
      get isUnreliable() {
        return 0 !== (8 & this.flags)
      }
      set isUnreliable(FF) {
        this.flags = FF ? 8 | this.flags : -9 & this.flags
      }
      get isPatchOnly() {
        return 0 !== (this.flags & MI)
      }
      set isPatchOnly(FF) {
        this.flags = FF ? this.flags | MI : this.flags & ~MI
      }
      get isFullStateOnly() {
        return 0 !== (this.flags & eI)
      }
      set isFullStateOnly(FF) {
        this.flags = FF ? this.flags | eI : this.flags & ~eI
      }
      get isStreamCollection() {
        return 0 !== (64 & this.flags)
      }
      set isStreamCollection(FF) {
        this.flags = FF ? 64 | this.flags : -65 & this.flags
      }
      get needsRestage() {
        return 0 !== (this.flags & DI)
      }
      set needsRestage(FF) {
        this.flags = FF ? this.flags | DI : -129 & this.flags
      }
      get hasFilteredFields() {
        return this.isFiltered || this.encDescriptor.hasAnyView
      }
      ensureUnreliableRecorder() {
        return void 0 === this.unreliableRecorder && (this.unreliableRecorder = this._isSchema ? new Ec(this.metadata?.[DF] ?? 0) : new gc), this.unreliableRecorder
      }
      isFieldUnreliable(FF) {
        const cF = this.encDescriptor;
        return !!cF.hasAnyUnreliable && (FF < 32 ? 0 !== (cF.unreliableBitmask & 1 << FF) : Nc.hasUnreliableAtIndex(this.metadata, FF))
      }
      isFieldFullStateOnly(FF) {
        if (this.isFullStateOnly) return !0;
        const cF = this.encDescriptor;
        return !!cF.hasAnyFullStateOnly && (FF < 32 ? 0 !== (cF.fullStateOnlyBitmask & 1 << FF) : Nc.hasFullStateOnlyAtIndex(this.metadata, FF))
      }
      isFieldStream(FF) {
        const cF = this.encDescriptor;
        return !!cF.hasAnyStream && (FF < 32 ? 0 !== (cF.streamBitmask & 1 << FF) : Nc.hasStreamAtIndex(this.metadata, FF))
      }
      constructor(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : FF;
        this.ref = FF, this.refTarget = cF;
        const IF = FI(FF);
        this.encDescriptor = IF, this.metadata = IF.metadata;
        const KF = IF.isSchema;
        if (this._isSchema = KF, this.ops = void 0, this.collDirty = void 0, this.collPureOps = void 0, KF) {
          const FF = this.metadata?.[DF] ?? 0;
          FF > 7 && (this.ops = new Uint8Array(FF + 1))
        } else this.collDirty = new Map
      }
      _opAt(FF) {
        const cF = this.ops;
        if (void 0 !== cF) return cF[FF];
        const IF = (3 & FF) << 3;
        return FF < 4 ? this.opsLow >>> IF & 255 : this.opsHigh >>> IF & 255
      }
      _opPut(FF, cF) {
        const IF = this.ops;
        if (void 0 !== IF) return void(IF[FF] = cF);
        const KF = (3 & FF) << 3,
          sF = ~(255 << KF);
        FF < 4 ? this.opsLow = this.opsLow & sF | cF << KF : this.opsHigh = this.opsHigh & sF | cF << KF
      }
      _markDirty(FF) {
        FF < 32 ? this.dirtyLow |= 1 << FF : this.dirtyHigh |= 1 << FF - 32
      }
      record(FF, cF) {
        if (this._isSchema) {
          const IF = this._opAt(FF);
          0 === IF ? this._opPut(FF, cF) : (IF === sF.DELETE || IF === sF.ADD && cF === sF.DELETE_AND_ADD) && this._opPut(FF, sF.DELETE_AND_ADD), this._markDirty(FF)
        } else {
          const IF = this.collDirty,
            KF = IF.get(FF);
          let AF;
          AF = void 0 === KF ? cF : KF === sF.DELETE || KF === sF.ADD && cF === sF.DELETE_AND_ADD ? sF.DELETE_AND_ADD : KF, IF.set(FF, AF)
        }
      }
      recordDelete(FF, cF) {
        this._isSchema ? (this._opPut(FF, cF), this._markDirty(FF)) : this.collDirty.set(FF, cF)
      }
      recordRaw(FF, cF) {
        this._isSchema ? (this._opPut(FF, cF), this._markDirty(FF)) : this.collDirty.set(FF, cF)
      }
      recordPure(FF) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): pure operations are not supported");
        (this.collPureOps ??= []).push([this.collDirty.size, FF])
      }
      operationAt(FF) {
        if (this._isSchema) {
          const cF = this._opAt(FF);
          return 0 === cF ? void 0 : cF
        }
        return this.collDirty.get(FF)
      }
      setOperationAt(FF, cF) {
        if (this._isSchema) this._opPut(FF, cF);
        else {
          const IF = this.collDirty;
          IF.has(FF) && IF.set(FF, cF)
        }
      }
      forEach(FF) {
        this.forEachWithCtx(FF, fI)
      }
      forEachWithCtx(FF, cF) {
        if (this._isSchema) {
          let IF = this.dirtyLow,
            KF = this.dirtyHigh;
          const sF = this.ops;
          if (void 0 !== sF) {
            for (; 0 !== IF;) {
              const KF = IF & -IF,
                AF = 31 - Math.clz32(KF);
              IF ^= KF, cF(FF, AF, sF[AF])
            }
            for (; 0 !== KF;) {
              const IF = KF & -KF,
                AF = 31 - Math.clz32(IF) + 32;
              KF ^= IF, cF(FF, AF, sF[AF])
            }
          } else {
            const KF = this.opsLow,
              sF = this.opsHigh;
            for (; 0 !== IF;) {
              const AF = IF & -IF,
                uF = 31 - Math.clz32(AF);
              IF ^= AF, cF(FF, uF, pI(KF, sF, uF))
            }
          }
          return
        }
        const IF = this.collDirty,
          KF = this.collPureOps;
        if (void 0 !== KF && KF.length > 0) {
          let sF = 0,
            AF = 0;
          for (const [uF, iF] of IF) {
            for (; sF < KF.length && KF[sF][0] <= AF;) {
              const IF = KF[sF++][1];
              cF(FF, -IF, IF)
            }
            cF(FF, uF, iF), AF++
          }
          for (; sF < KF.length;) {
            const IF = KF[sF++][1];
            cF(FF, -IF, IF)
          }
        } else
          for (const [sF, AF] of IF) cF(FF, sF, AF)
      }
      size() {
        return this._isSchema ? Wc(this.dirtyLow) + Wc(this.dirtyHigh) : this.collDirty.size + (this.collPureOps?.length ?? 0)
      }
      has() {
        return this._isSchema ? 0 !== (this.dirtyLow | this.dirtyHigh) : this.collDirty.size > 0 || void 0 !== this.collPureOps && this.collPureOps.length > 0
      }
      reset() {
        if (this._isSchema) return this.dirtyLow = 0, this.dirtyHigh = 0, void(void 0 !== this.ops ? this.ops.fill(0) : (this.opsLow = 0, this.opsHigh = 0));
        this.collDirty.clear(), void 0 !== this.collPureOps && (this.collPureOps.length = 0), this.flags &= -513
      }
      recycle() {
        if (void 0 !== this.root) throw new Error(`@colyseus/schema: cannot recycle an attached ChangeTree (${this.ref?.constructor?.name}). Remove the instance from its parent collection before releasing it to a pool.`);
        this.reset(), this.unreliableRecorder?.reset(), this.flags = 132, this._fullSyncGen = 0, this.parentRef = void 0, this._parentIndex = void 0, this.extraParents = void 0, this.changesNode = void 0, this.unreliableChangesNode = void 0, this.paused = !1, this.visibleViews = void 0, this.tagViews = void 0, this.subscribedViews = void 0
      }
      insertAt(FF, cF) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): insertAt is not supported");
        const IF = this.collDirty,
          KF = new Map,
          AF = !this.paused && !this.isFullStateOnly;
        if (FF > 0)
          for (const [sF, uF] of IF) sF < FF && KF.set(sF, uF);
        if (AF)
          for (let uF = 0; uF < cF; uF++) KF.set(FF + uF, sF.ADD);
        for (const [sF, uF] of IF) sF >= FF && KF.set(sF + cF, uF);
        this.collDirty = KF, AF && this.root?.enqueueChangeTree(this)
      }
      removeAt(FF, cF) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): removeAt is not supported");
        const IF = this.collDirty,
          KF = FF + cF;
        let sF = !1;
        for (const uF of IF.keys())
          if (uF >= KF) {
            sF = !0;
            break
          } if (!sF) {
          for (let cF = FF; cF < KF; cF++) IF.delete(cF);
          return
        }
        const AF = new Map;
        for (const [uF, iF] of IF) uF < FF ? AF.set(uF, iF) : uF >= KF && AF.set(uF - cF, iF);
        this.collDirty = AF
      }
      unshift(FF) {
        this.insertAt(0, FF)
      }
      setRoot(FF) {
        ! function(FF, cF) {
          FF.root = cF;
          const IF = cF.add(FF);
          AI(FF, FF.parent, FF.parentIndex), IF && JI(FF, cF, SI)
        }(this, FF)
      }
      setParent(FF, cF, IF) {
        zI(this, FF, cF, IF)
      }
      forEachChild(FF) {
        JI(this, FF, BI)
      }
      forEachChildWithCtx(FF, cF) {
        JI(this, FF, cF)
      }
      forEachLive(FF) {
        sI(this, FF, KI)
      }
      forEachLiveWithCtx(FF, cF) {
        sI(this, FF, cF)
      }
      operation(FF) {
        this.paused || this.isFullStateOnly || (this.recordPure(FF), this.root?.enqueueChangeTree(this))
      }
      _routeAndRecord(FF, cF, IF) {
        if (!this.paused && !this.isFieldFullStateOnly(FF)) {
          if (this.isFieldUnreliable(FF) && !this.isNew) {
            const KF = this.ensureUnreliableRecorder();
            return IF ? KF.recordRaw(FF, cF) : KF.record(FF, cF), void this.root?.enqueueUnreliable(this)
          }
          IF ? this.recordRaw(FF, cF) : this.record(FF, cF), this.root?.enqueueChangeTree(this)
        }
      }
      change(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sF.ADD;
        this._routeAndRecord(FF, cF, !1)
      }
      indexedOperation(FF, cF) {
        this._routeAndRecord(FF, cF, !0)
      }
      getChange(FF) {
        return this.operationAt(FF)
      }
      pause() {
        this.paused = !0
      }
      resume() {
        this.paused = !1
      }
      untracked(FF) {
        const cF = this.paused;
        this.paused = !0;
        try {
          return FF()
        } finally {
          this.paused = cF
        }
      }
      markDirty(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sF.ADD;
        const IF = this.paused;
        this.paused = !1;
        try {
          this.change(FF, cF)
        } finally {
          this.paused = IF
        }
      }
      getValue(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.refTarget[kF](FF, cF)
      }
      delete(FF, cF) {
        if (void 0 === FF) {
          try {
            throw new Error(`@colyseus/schema ${this.ref.constructor.name}: trying to delete non-existing index '${FF}'`)
          } catch (As) {
            console.warn(As)
          }
          return
        }
        if (this.paused || this.isFieldFullStateOnly(FF)) return this.getValue(FF);
        const IF = this.isFieldUnreliable(FF) && !this.isNew;
        IF ? this.ensureUnreliableRecorder().recordDelete(FF, cF ?? sF.DELETE) : this.recordDelete(FF, cF ?? sF.DELETE);
        const KF = this.getValue(FF);
        return KF && KF[zF] && this.root?.remove(KF[zF]), IF ? this.root?.enqueueUnreliable(this) : this.root?.enqueueChangeTree(this), KF
      }
      endEncode() {
        this.reset(), this.changesNode = void 0, this._isSchema || this.refTarget[SF]?.(), this.isNew = !1
      }
      endEncodeUnreliable() {
        this.unreliableRecorder?.reset(), this.unreliableChangesNode = void 0, this._isSchema || this.refTarget[SF]?.()
      }
      discard() {
        this._isSchema || this.refTarget[SF]?.(), this.reset(), this.unreliableRecorder?.reset()
      }
      discardAll() {
        const FF = FF => {
          if (FF < 0) return;
          const cF = this.getValue(FF);
          cF && cF[zF] && cF[zF].discardAll()
        };
        this.forEach(FF), this.unreliableRecorder?.forEach(FF), this.discard()
      }
      get changed() {
        return this.has() || (this.unreliableRecorder?.has() ?? !1)
      }
      get parent() {
        return this.parentRef
      }
      get parentIndex() {
        return this._parentIndex
      }
      addParent(FF, cF) {
        ! function(FF, cF, IF) {
          if (FF.parentRef) {
            if (FF.parentRef[zF] === cF[zF]) return void(FF._parentIndex = IF);
            if (cI(FF, ((FF, IF) => FF[zF] === cF[zF]))) return void(FF._parentIndex = IF)
          }
          void 0 === FF.parentRef ? (FF.parentRef = cF, FF._parentIndex = IF) : (FF.extraParents = {
            ref: FF.parentRef,
            index: FF._parentIndex,
            next: FF.extraParents
          }, FF.parentRef = cF, FF._parentIndex = IF)
        }(this, FF, cF)
      }
      setParentIndex(FF, cF) {
        ! function(FF, cF, IF) {
          if (void 0 !== FF.extraParents)
            if (FF.parentRef[zF] !== cF[zF]) {
              for (let KF = FF.extraParents; void 0 !== KF; KF = KF.next)
                if (KF.ref[zF] === cF[zF]) return void(KF.index = IF)
            } else FF._parentIndex = IF;
          else FF._parentIndex = IF
        }(this, FF, cF)
      }
      removeParent() {
        return function(FF, cF) {
          if (FF.parentRef && FF.parentRef[zF] === cF[zF]) return FF.extraParents ? (FF.parentRef = FF.extraParents.ref, FF._parentIndex = FF.extraParents.index, FF.extraParents = FF.extraParents.next) : (FF.parentRef = void 0, FF._parentIndex = void 0), !0;
          let IF = FF.extraParents,
            KF = null;
          for (; IF;) {
            if (IF.ref[zF] === cF[zF]) return KF ? KF.next = IF.next : FF.extraParents = IF.next, !0;
            KF = IF, IF = IF.next
          }
          return void 0 === FF.parentRef
        }(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.parent)
      }
      findParent(FF) {
        return function(FF, cF) {
          if (void 0 !== FF.parentRef && cF(FF.parentRef, FF._parentIndex)) return {
            ref: FF.parentRef,
            index: FF._parentIndex
          };
          for (let IF = FF.extraParents; void 0 !== IF; IF = IF.next)
            if (cF(IF.ref, IF.index)) return {
              ref: IF.ref,
              index: IF.index
            }
        }(this, FF)
      }
      hasParent(FF) {
        return cI(this, FF)
      }
      indexInParent(FF) {
        return function(FF, cF) {
          if (FF.parentRef && FF.parentRef[zF] === cF[zF]) return FF._parentIndex;
          for (let IF = FF.extraParents; void 0 !== IF; IF = IF.next)
            if (IF.ref[zF] === cF[zF]) return IF.index
        }(this, FF)
      }
      getAllParents() {
        return function(FF) {
          const cF = [];
          FF.parentRef && cF.push({
            ref: FF.parentRef,
            index: FF._parentIndex
          });
          let IF = FF.extraParents;
          for (; IF;) cF.push({
            ref: IF.ref,
            index: IF.index
          }), IF = IF.next;
          return cF
        }(this)
      }
    }
    class aI {
      ref;
      root = void 0;
      parentRef = void 0;
      paused = !1;
      isNew = !1;
      flags = 0;
      constructor(FF) {
        this.ref = FF
      }
      change() {}
      delete() {}
      indexedOperation() {}
      operation() {}
      setParent() {}
      addParent() {}
      setParentIndex() {}
      removeParent() {
        return !1
      }
      getChange() {
        return 0
      }
      discard() {}
      discardAll() {}
      pause() {}
      resume() {}
      untracked(FF) {
        return FF()
      }
      markDirty() {}
      forEachChild(FF) {
        const cF = this.ref;
        if (cF[BF]) {
          if ("string" !== typeof cF[BF])
            for (const [IF, KF] of cF.entries()) KF && FF(KF[zF], cF._collectionIndexes?.[IF] ?? IF);
          return
        }
        const IF = cF.constructor,
          KF = IF?.[Symbol.metadata];
        if (!KF) return;
        const sF = KF[LF] ?? [];
        for (let AF = 0; AF < sF.length; AF++) {
          const IF = sF[AF],
            uF = cF[KF[IF].name];
          uF && FF(uF[zF], IF)
        }
      }
      forEachChildWithCtx(FF, cF) {
        this.forEachChild(((IF, KF) => cF(FF, IF, KF)))
      }
      forEachLive() {}
      forEachLiveWithCtx() {}
      forEach() {}
    }

    function qI(FF) {
      let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : FF;
      var IF;
      Object.defineProperty(FF, zF, {
        value: (IF = cF, new aI(IF)),
        enumerable: !1,
        writable: !0
      })
    }

    function PI(FF, cF, IF, KF, AF, uF, bF) {
      void 0 !== bF ? bF(cF, KF, uF) : "string" === typeof IF ? cc[IF]?.(cF, KF, uF) : null != IF[Symbol.metadata] ? (cc.number(cF, KF[iF], uF), (AF & sF.ADD) === sF.ADD && FF.tryEncodeTypeId(cF, IF, KF.constructor, uF)) : cc.number(cF, KF[iF], uF)
    }
    const TI = function(FF, cF, IF, KF, AF, uF, iF, bF) {
        if (cF[uF.offset++] = 255 & (KF | AF), AF === sF.DELETE) return;
        const oF = IF.encDescriptor,
          rF = IF.ref,
          GF = rF[RF][KF] ?? rF[oF.names[KF]];
        PI(FF, cF, oF.types[KF], GF, AF, uF, oF.encoders[KF])
      },
      dI = function(FF, cF, IF, KF, AF, uF) {
        if (cF[uF.offset++] = 255 & AF, cc.number(cF, KF, uF), AF === sF.DELETE) return;
        const iF = IF.ref;
        if ((AF & sF.ADD) === sF.ADD) {
          const FF = iF.$indexes.get(KF);
          cc.string(cF, FF, uF)
        }
        PI(FF, cF, iF[BF], iF[kF](KF), AF, uF)
      },
      XI = function(FF, cF, IF, KF, AF, uF) {
        if (cF[uF.offset++] = 255 & AF, cc.number(cF, KF, uF), AF === sF.DELETE) return;
        const iF = IF.ref;
        PI(FF, cF, iF[BF], iF[kF](KF), AF, uF)
      },
      yI = function(FF, cF, IF, KF, AF, uF) {
        const iF = IF.ref;
        (AF & sF.ADD) === sF.ADD && "function" === typeof iF.set ? dI(FF, cF, IF, KF, AF, uF) : XI(FF, cF, IF, KF, AF, uF)
      },
      lI = function(FF, cF, IF, KF, AF, uF, bF, oF) {
        const rF = IF.refTarget,
          GF = rF[BF],
          QF = "string" !== typeof GF;
        let YF;
        if (oF && IF.isFiltered && QF) {
          const FF = rF.tmpItems[KF];
          if (!FF) return;
          if (YF = FF[iF], AF === sF.DELETE) AF = sF.DELETE_BY_REFID;
          else if ((AF & sF.ADD) === sF.ADD) AF = sF.ADD_BY_REFID;
          else if ((AF & sF.MOVE) === sF.MOVE) return
        } else if (AF === sF.DELETE && QF) {
          const FF = rF.tmpItems[KF];
          if (!FF) return;
          YF = FF[iF], AF = sF.DELETE_BY_REFID
        } else YF = KF;
        if (cF[uF.offset++] = 255 & AF, cc.number(cF, YF, uF), AF === sF.DELETE || AF === sF.DELETE_BY_REFID) return;
        PI(FF, cF, GF, rF[kF](KF, bF), AF, uF)
      };

    function HI(FF, cF, IF, KF, AF, uF, bF) {
      const oF = FF.resyncVisited;
      let rF = oF.get(FF.currentRefId);
      if (void 0 === rF && oF.set(FF.currentRefId, rF = new Set), rF.add(KF), void 0 !== AF && IF === sF.ADD && AF !== uF) {
        const IF = AF[iF];
        void 0 !== IF && (FF.root.removeRef(IF), bF?.push({
          ref: cF,
          refId: FF.currentRefId,
          op: sF.DELETE,
          dynamicIndex: KF,
          value: void 0,
          previousValue: AF
        }))
      }
    }

    function OI(FF, cF, IF, KF) {
      const sF = cF[iF];
      if (void 0 === sF || IF.has(sF)) return;
      IF.add(sF);
      const AF = cF.constructor[Symbol.metadata],
        uF = AF?.[LF];
      if (void 0 === uF) return;
      const bF = AF[qF];
      for (let iF = 0; iF < uF.length; iF++) {
        const sF = uF[iF];
        if (void 0 !== bF && bF.includes(sF)) continue;
        const oF = AF[sF],
          rF = cF[oF.name];
        rF && (CK.is(oF.type) ? OI(FF, rF, IF, KF) : UI(FF, rF, IF, KF))
      }
    }

    function UI(FF, cF, IF, KF) {
      const AF = cF[JF] ?? cF,
        uF = AF[iF];
      if (void 0 === uF || IF.has(uF)) return;
      IF.add(uF);
      const bF = FF.resyncVisited.get(uF);
      if (void 0 === bF) return;
      const oF = FF.root;
      AF[YF](bF, ((FF, IF) => {
        KF?.push({
          ref: cF,
          refId: uF,
          op: sF.DELETE,
          dynamicIndex: IF,
          value: void 0,
          previousValue: FF
        });
        const AF = FF?.[iF];
        void 0 !== AF && oF.removeRef(AF)
      }), (cF => {
        CK.isSchema(cF) && OI(FF, cF, IF, KF)
      }))
    }
    const hI = 1,
      mI = 2,
      nI = 3,
      ZI = 4,
      jI = 5;

    function NI(FF, cF, IF, KF, AF, uF, bF, oF, rF) {
      const GF = FF.root;
      let kF;
      if ((cF & sF.DELETE) === sF.DELETE) {
        const FF = AF?.[iF];
        void 0 !== FF && GF.removeRef(FF), cF !== sF.DELETE_AND_ADD && IF[QF](KF), kF = void 0
      }
      if (cF === sF.DELETE);
      else if ("string" === typeof uF) kF = Vc[uF](bF, oF);
      else if (Xc(uF)) kF = function(FF, cF, IF) {
        return lc(FF, (0, Vc[FF.wire])(cF, IF))
      }(uF.quantized, bF, oF);
      else if (CK.is(uF)) {
        const IF = Vc.number(bF, oF);
        if (kF = GF.refs.get(IF), (cF & sF.ADD) === sF.ADD) {
          const KF = FF.getInstanceType(bF, oF, uF);
          kF || (kF = FF.createInstanceOfType(KF)), GF.addRef(IF, kF, kF !== AF || cF === sF.DELETE_AND_ADD && kF === AF)
        }
      } else {
        const IF = (YF = Object.keys(uF)[0], tc[YF]),
          KF = Vc.number(bF, oF);
        null !== FF.resyncVisited && function(FF, cF) {
          const IF = FF.resyncVisited;
          IF.has(cF) || IF.set(cF, new Set)
        }(FF, KF);
        const QF = GF.refs.has(KF) ? AF || GF.refs.get(KF) : IF.constructor.initializeForDecoder();
        if (kF = QF.clone(!0), kF[BF] = Object.values(uF)[0], AF) {
          let FF = AF[iF];
          if (void 0 !== FF && KF !== FF) {
            (cF & sF.DELETE) !== sF.DELETE && GF.removeRef(FF);
            const IF = AF.entries();
            let KF;
            for (;
              (KF = IF.next()) && !KF.done;) {
              const [cF, IF] = KF.value;
              "object" === typeof IF && (FF = IF[iF]), rF?.push({
                ref: AF,
                refId: FF,
                op: sF.DELETE,
                field: cF,
                value: void 0,
                previousValue: IF
              })
            }
          }
        }
        GF.addRef(KF, kF, QF !== AF || cF === sF.DELETE_AND_ADD && QF === AF)
      }
      var YF;
      return kF
    }
    const wI = function(FF, cF, IF, KF, sF) {
        const AF = cF[IF.offset++],
          uF = KF.constructor[Symbol.metadata],
          iF = AF >> 6 << 6,
          bF = AF % (iF || 255),
          oF = uF[bF];
        if (void 0 === oF) return console.warn("@colyseus/schema: field not defined at", {
          index: bF,
          ref: KF.constructor.name,
          metadata: uF
        }), -1;
        const rF = !0 === oF.deprecated,
          GF = rF ? void 0 : KF[kF](bF),
          QF = NI(FF, iF, KF, bF, GF, oF.type, cF, IF, sF);
        rF || (null !== QF && void 0 !== QF && (KF[oF.name] = QF), GF !== QF && sF?.push({
          ref: KF,
          refId: FF.currentRefId,
          op: iF,
          field: oF.name,
          value: QF,
          previousValue: GF
        }))
      },
      EI = function(FF, cF, IF, KF, AF) {
        const uF = KF[JF] ?? KF,
          iF = cF[IF.offset++];
        if (iF === sF.CLEAR) return FF.removeChildRefs(uF, AF), void uF.clear();
        const bF = Vc.number(cF, IF),
          oF = uF[BF],
          rF = uF.constructor.COLLECTION_KIND;
        let GF;
        (iF & sF.ADD) === sF.ADD ? rF === hI ? (GF = Vc.string(cF, IF), uF.setIndex(bF, GF)) : GF = bF : GF = uF.getIndex(bF);
        const QF = uF[kF](bF),
          YF = NI(FF, iF, KF, bF, QF, oF, cF, IF, AF);
        if (null !== FF.resyncVisited && HI(FF, KF, iF, GF, QF, YF, AF), null !== YF && void 0 !== YF) switch (rF) {
          case hI:
            uF.$items.set(GF, YF);
            break;
          case mI:
            uF.$setAt(bF, YF, null !== FF.resyncVisited && iF === sF.ADD ? sF.REPLACE : iF);
            break;
          case nI:
          case ZI:
          case jI:
            uF.$items.has(bF) || (uF.$items.set(bF, YF), "number" === typeof uF.$refId && bF >= uF.$refId && (uF.$refId = bF + 1));
            break;
          default:
            console.warn(`@colyseus/schema: missing COLLECTION_KIND on ${uF.constructor?.name} \u2014 item at index ${bF} was not stored.`)
        }
        QF !== YF && AF?.push({
          ref: KF,
          refId: FF.currentRefId,
          op: iF,
          dynamicIndex: GF,
          value: YF,
          previousValue: QF
        })
      },
      gI = function(FF, cF, IF, KF, AF) {
        const uF = KF[JF] ?? KF;
        let iF, bF = cF[IF.offset++];
        if (bF === sF.CLEAR) return FF.removeChildRefs(uF, AF), void uF.clear();
        if (bF === sF.REVERSE) return void uF.items.reverse();
        if (bF === sF.DELETE_BY_REFID) {
          const bF = Vc.number(cF, IF),
            oF = FF.root.refs.get(bF);
          if (void 0 === oF) return;
          if (FF.root.removeRef(bF), iF = uF.findIndex((FF => FF === oF)), -1 === iF) return;
          return uF[QF](iF), void AF?.push({
            ref: KF,
            refId: FF.currentRefId,
            op: sF.DELETE,
            dynamicIndex: iF,
            value: void 0,
            previousValue: oF
          })
        }
        if (bF === sF.ADD_BY_REFID) {
          const KF = Vc.number(cF, IF),
            sF = FF.root.refs.get(KF);
          sF && (iF = uF.findIndex((FF => FF === sF))), -1 !== iF && void 0 !== iF || (iF = uF.length)
        } else iF = Vc.number(cF, IF);
        const oF = uF[BF];
        let rF = iF;
        const GF = uF.items[iF],
          kF = NI(FF, bF, KF, iF, GF, oF, cF, IF, AF);
        null !== FF.resyncVisited && HI(FF, KF, bF, iF, GF, kF, AF), null !== kF && void 0 !== kF && kF !== GF && uF.$setAt(iF, kF, null !== FF.resyncVisited && bF === sF.ADD ? sF.REPLACE : bF), GF !== kF && AF?.push({
          ref: KF,
          refId: FF.currentRefId,
          op: bF,
          dynamicIndex: rF,
          value: kF,
          previousValue: GF
        })
      };
    class WI extends Error {}

    function vI(FF, cF, IF, KF) {
      if (!(FF instanceof cF)) throw new WI(`a '${cF.name}' was expected, but '${FF&&FF.constructor.name}' was provided in ${IF.constructor.name}#${KF}`)
    }
    const FK = (FF, cF) => {
        const IF = FF.toString(),
          KF = cF.toString();
        return IF < KF ? -1 : IF > KF ? 1 : 0
      },
      cK = {
        get: (FF, cF) => "symbol" === typeof cF || isNaN(cF) ? Reflect.get(FF, cF) : FF.items[cF],
        set: (FF, cF, IF) => {
          if ("symbol" !== typeof cF && !isNaN(cF)) {
            if (void 0 === IF || null === IF) FF.$deleteAt(cF);
            else {
              let KF;
              if (IF[zF]) {
                vI(IF, FF[BF], FF, cF);
                const AF = FF.items[cF];
                FF.isMovingItems ? (KF = FF.$wireIndex(Number(cF)), void 0 !== AF ? IF[zF].isNew ? FF[zF].indexedOperation(KF, sF.MOVE_AND_ADD) : (FF[zF].getChange(KF) & sF.DELETE) === sF.DELETE ? FF[zF].indexedOperation(KF, sF.DELETE_AND_MOVE) : FF[zF].indexedOperation(KF, sF.MOVE) : IF[zF].isNew && FF[zF].indexedOperation(KF, sF.ADD), IF[zF].setParent(FF, FF[zF].root, KF)) : KF = FF.$changeAt(Number(cF), IF), void 0 !== AF && AF[zF].root?.remove(AF[zF])
              } else KF = FF.$changeAt(Number(cF), IF);
              FF.items[cF] = IF, void 0 !== KF && (FF.tmpItems[KF] = IF)
            }
            return !0
          }
          return Reflect.set(FF, cF, IF)
        },
        deleteProperty: (FF, cF) => ("number" === typeof cF ? FF.$deleteAt(cF) : delete FF[cF], !0),
        has: (FF, cF) => "symbol" === typeof cF || isNaN(Number(cF)) ? Reflect.has(FF, cF) : Reflect.has(FF.items, cF)
      };
    class IK {
      [zF];
      [iF];
      [JF];
      [BF];
      items = [];
      tmpItems = [];
      deletedIndexes = [];
      isMovingItems = !1;
      _needsCompaction = !1;
      static[oF] = lI;
      static[rF] = gI;
      static COLLECTION_KIND = mI;
      static[GF](FF, cF, IF) {
        if (!IF) return !0;
        const KF = FF[JF] ?? FF;
        return "string" === typeof KF[BF] || IF.isChangeTreeVisible(KF.tmpItems[cF]?.[zF])
      }
      static is(FF) {
        return Array.isArray(FF) || void 0 !== FF.array
      }
      static from(FF) {
        return new IK(...Array.from(FF))
      }
      constructor() {
        this[BF] = void 0, this[JF] = this;
        const FF = new Proxy(this, cK);
        return Object.defineProperty(this, zF, {
          value: new xI(FF, this),
          enumerable: !1,
          writable: !0
        }), arguments.length > 0 && this.push(...arguments), FF
      }
      static initializeForDecoder() {
        const FF = Object.create(IK.prototype);
        FF.items = [], FF.isMovingItems = !1, FF._needsCompaction = !1, FF[BF] = void 0, FF[JF] = FF;
        const cF = new Proxy(FF, cK);
        return qI(FF, cF), cF
      }
      set length(FF) {
        0 === FF ? this.clear() : FF < this.items.length ? this.splice(FF, this.length - FF) : console.warn("ArraySchema: can't set .length to a higher value than its length.")
      }
      get length() {
        return this.items.length
      }
      pauseTracking() {
        this[zF].pause()
      }
      resumeTracking() {
        this[zF].resume()
      }
      untracked(FF) {
        return this[zF].untracked(FF)
      }
      get isTrackingPaused() {
        return this[zF].paused
      }
      push() {
        const FF = this[JF],
          cF = FF.items,
          IF = FF.tmpItems,
          KF = FF[zF],
          AF = FF[BF];
        let uF = IF.length;
        for (let iF = 0, bF = arguments.length; iF < bF; iF++, uF++) {
          const bF = iF < 0 || arguments.length <= iF ? void 0 : arguments[iF];
          if (void 0 === bF || null === bF) return;
          "object" === typeof bF && AF && vI(bF, AF, FF, iF), KF.indexedOperation(uF, sF.ADD), cF.push(bF), IF.push(bF), bF[zF]?.setParent(this, KF.root, uF)
        }
        return uF
      }
      pop() {
        const FF = this[JF],
          cF = FF.tmpItems,
          IF = FF.deletedIndexes;
        let KF = -1;
        for (let AF = cF.length - 1; AF >= 0; AF--)
          if (!0 !== IF[AF]) {
            KF = AF;
            break
          } if (KF < 0) return;
        const sF = FF.$isUnsentAdd(KF);
        return FF[zF].delete(KF), sF ? FF.$cancelAdd(KF) : IF[KF] = !0, FF.items.pop()
      }
      at(FF) {
        return FF < 0 && (FF += this.length), this.items[FF]
      }
      $wireIndex(FF) {
        const cF = this.deletedIndexes;
        if (0 === cF.length) return FF;
        const IF = this.tmpItems;
        let KF = 0;
        for (let sF = 0; sF < IF.length; sF++)
          if (!0 !== cF[sF]) {
            if (KF === FF) return sF;
            KF++
          } return IF.length + (FF - KF)
      }
      $isUnsentAdd(FF) {
        const cF = this[zF];
        return 0 === (576 & cF.flags) && !cF.paused && "string" !== typeof this[BF] && cF.operationAt(FF) === sF.ADD
      }
      $cancelAdd(FF) {
        let cF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const IF = this[zF],
          KF = this.tmpItems[FF];
        this.tmpItems.splice(FF, 1), this.deletedIndexes.length > 0 && this.deletedIndexes.splice(FF, 1), IF.removeAt(FF, 1);
        const sF = KF?.[zF];
        void 0 !== sF && void 0 === sF.root && sF.removeParent(this), cF && this.$reindexChildren(FF)
      }
      $reindexChildren(FF, cF) {
        if (!this[zF].hasFilteredFields) return;
        if ("string" === typeof this[BF]) return;
        const IF = this.tmpItems,
          KF = IF.length;
        if (void 0 !== cF)
          for (; FF < KF && IF[FF] === cF[FF];) FF++;
        for (let sF = FF; sF < KF; sF++) IF[sF]?.[zF]?.setParentIndex(this, sF)
      }
      $changeAt(FF, cF) {
        if (void 0 === cF || null === cF) return void console.error("ArraySchema items cannot be null nor undefined; Use `splice(index, 1)` instead.");
        if (this.items[FF] === cF) return;
        const IF = void 0 !== this.items[FF] ? "object" === typeof cF ? sF.DELETE_AND_ADD : sF.REPLACE : sF.ADD,
          KF = this.$wireIndex(FF),
          AF = this[zF];
        return AF.change(KF, IF), cF[zF]?.setParent(this, AF.root, KF), KF
      }
      $deleteAt(FF, cF) {
        this[zF].delete(this.$wireIndex(FF), cF)
      }
      $setAt(FF, cF, IF) {
        IF === sF.ADD && void 0 !== this.items[FF] ? this.items.splice(FF, 0, cF) : IF === sF.DELETE_AND_MOVE ? (this.items.splice(FF, 1), this.items[FF] = cF) : (FF > this.items.length && (this._needsCompaction = !0), this.items[FF] = cF)
      }
      clear() {
        const FF = this[JF];
        if (0 === FF.items.length) return;
        const cF = FF[zF];
        cF.forEachChild(((FF, IF) => {
          cF.root?.remove(FF)
        })), cF.discard(), cF.operation(sF.CLEAR), FF.items.length = 0, FF.tmpItems.length = 0
      } [VF]() {
        const FF = this[JF] ?? this,
          cF = FF[zF];
        if (cF.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed ArraySchema (pooling not supported).");
        const IF = FF.items;
        for (let KF = 0; KF < IF.length; KF++) IF[KF]?.[VF]?.();
        FF.items.length = 0, FF.tmpItems.length = 0, FF.deletedIndexes.length = 0, cF.recycle(), FF[iF] = void 0
      }
      concat() {
        return new IK(...this.items.concat(...arguments))
      }
      join(FF) {
        return this.items.join(FF)
      }
      reverse() {
        const FF = this[JF],
          cF = FF[zF];
        if (cF.has() || FF.deletedIndexes.length > 0) {
          const cF = FF.items.slice().reverse();
          return this.clear(), this.push(...cF), this
        }
        return cF.operation(sF.REVERSE), FF.items.reverse(), FF.tmpItems.reverse(), FF.$reindexChildren(0), this
      }
      shift() {
        const FF = this[JF],
          cF = FF.items;
        if (0 === cF.length) return;
        const IF = FF[zF],
          KF = FF.deletedIndexes;
        let AF = 0;
        for (; !0 === KF[AF];) AF++;
        const uF = FF.$isUnsentAdd(AF);
        return IF.delete(AF, sF.DELETE), uF ? FF.$cancelAdd(AF) : KF[AF] = !0, cF.shift()
      }
      slice(FF, cF) {
        const IF = new IK;
        return IF.push(...this.items.slice(FF, cF)), IF
      }
      sort() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : FK;
        const cF = this[JF];
        cF.isMovingItems = !0;
        const IF = cF[zF];
        return cF.items.sort(FF).forEach(((FF, cF) => IF.change(cF, sF.REPLACE))), cF.tmpItems.sort(FF), cF.$reindexChildren(0), cF.isMovingItems = !1, this
      }
      splice(FF, cF) {
        const IF = this[JF],
          KF = IF[zF],
          AF = IF.items,
          uF = IF.tmpItems,
          iF = IF.deletedIndexes,
          bF = AF.length,
          oF = uF.length;
        for (var rF = arguments.length, GF = new Array(rF > 2 ? rF - 2 : 0), kF = 2; kF < rF; kF++) GF[kF - 2] = arguments[kF];
        const QF = GF.length,
          YF = [];
        for (let sF = 0; sF < oF; sF++) !0 !== iF[sF] && YF.push(sF);
        let BF;
        if (bF > FF) {
          void 0 === cF && (cF = bF - FF);
          for (let AF = FF; AF < FF + cF; AF++) {
            const FF = YF[AF],
              cF = IF.$isUnsentAdd(FF);
            KF.delete(FF, sF.DELETE), cF ? (BF ??= []).push(FF) : iF[FF] = !0
          }
        } else cF = 0;
        if (QF > 0) {
          const AF = YF[FF] ?? bF,
            oF = Math.min(QF, cF);
          for (let FF = 0; FF < oF; FF++) {
            const cF = AF + FF;
            let IF;
            const bF = void 0 !== BF ? BF.indexOf(cF) : -1; - 1 !== bF ? (BF.splice(bF, 1), IF = sF.ADD) : IF = iF[cF] ? sF.DELETE_AND_ADD : sF.ADD, KF.indexedOperation(cF, IF), uF[cF] = GF[FF], iF[cF] = !1, GF[FF][zF]?.setParent(this, KF.root, cF)
          }
          const rF = QF - oF;
          if (rF > 0) {
            const FF = AF + oF;
            KF.insertAt(FF, rF);
            for (let cF = 0; cF < rF; cF++) GF[oF + cF][zF]?.setParent(this, KF.root, FF + cF);
            iF.length > 0 && iF.splice(FF, 0, ...new Array(rF).fill(!1)), uF.splice(FF, 0, ...GF.slice(oF)), IF.$reindexChildren(FF + rF)
          }
        }
        if (void 0 !== BF && BF.length > 0) {
          for (let FF = BF.length - 1; FF >= 0; FF--) IF.$cancelAdd(BF[FF], !1);
          IF.$reindexChildren(BF[0])
        }
        return KF.root?.enqueueChangeTree(KF), AF.splice(FF, cF, ...GF)
      }
      unshift() {
        const FF = this[JF],
          cF = FF[zF];
        cF.unshift(arguments.length);
        for (let KF = 0; KF < arguments.length; KF++)(KF < 0 || arguments.length <= KF ? void 0 : arguments[KF])?.[zF]?.setParent(this, cF.root, KF);
        const IF = FF.deletedIndexes;
        return IF.length > 0 && IF.unshift(...new Array(arguments.length).fill(!1)), FF.tmpItems.unshift(...arguments), FF.$reindexChildren(arguments.length), FF.items.unshift(...arguments)
      }
      indexOf(FF, cF) {
        return this.items.indexOf(FF, cF)
      }
      lastIndexOf(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length - 1;
        return this.items.lastIndexOf(FF, cF)
      }
      every(FF, cF) {
        return this.items.every(FF, cF)
      }
      some(FF, cF) {
        return this.items.some(FF, cF)
      }
      forEach(FF, cF) {
        return this.items.forEach(FF, cF)
      }
      map(FF, cF) {
        return this.items.map(FF, cF)
      }
      filter(FF, cF) {
        return this.items.filter(FF, cF)
      }
      reduce(FF, cF) {
        return this.items.reduce.apply(this.items, arguments)
      }
      reduceRight(FF, cF) {
        return this.items.reduceRight.apply(this.items, arguments)
      }
      find(FF, cF) {
        return this.items.find(FF, cF)
      }
      findIndex(FF, cF) {
        return this.items.findIndex(FF, cF)
      }
      fill(FF, cF, IF) {
        throw new Error("ArraySchema#fill() not implemented")
      }
      copyWithin(FF, cF, IF) {
        throw new Error("ArraySchema#copyWithin() not implemented")
      }
      toString() {
        return this.items.toString()
      }
      toLocaleString() {
        return this.items.toLocaleString()
      } [Symbol.iterator]() {
        return this.items[Symbol.iterator]()
      }
      static get[Symbol.species]() {
        return IK
      } [Symbol.unscopables];
      entries() {
        return this.items.entries()
      }
      keys() {
        return this.items.keys()
      }
      values() {
        return this.items.values()
      }
      includes(FF, cF) {
        return this.items.includes(FF, cF)
      }
      flatMap(FF, cF) {
        throw new Error("ArraySchema#flatMap() is not supported.")
      }
      flat(FF) {
        throw new Error("ArraySchema#flat() is not supported.")
      }
      findLast() {
        return this.items.findLast.apply(this.items, arguments)
      }
      findLastIndex() {
        for (var FF = arguments.length, cF = new Array(FF), IF = 0; IF < FF; IF++) cF[IF] = arguments[IF];
        return this.items.findLastIndex.apply(this.items, arguments)
      }
      with(FF, cF) {
        const IF = this.items.slice();
        return FF < 0 && (FF += this.length), IF[FF] = cF, new IK(...IF)
      }
      toReversed() {
        return this.items.slice().reverse()
      }
      toSorted(FF) {
        return this.items.slice().sort(FF)
      }
      toSpliced(FF, cF) {
        for (var IF = arguments.length, KF = new Array(IF > 2 ? IF - 2 : 0), sF = 2; sF < IF; sF++) KF[sF - 2] = arguments[sF];
        const AF = this.items.slice();
        return AF.splice.apply(AF, arguments), AF
      }
      shuffle() {
        return this.move((FF => {
          let cF = this.items.length;
          for (; 0 != cF;) {
            let FF = Math.floor(Math.random() * cF);
            cF--, [this[cF], this[FF]] = [this[FF], this[cF]]
          }
        }))
      }
      move(FF) {
        return this.isMovingItems = !0, FF(this), this.isMovingItems = !1, this
      } [kF](FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const IF = this[JF] ?? this;
        return cF || IF.deletedIndexes[FF] ? IF.items[FF] : IF.tmpItems[FF] || IF.items[FF]
      } [QF](FF) {
        const cF = this[JF] ?? this;
        cF.items[FF] = void 0, cF._needsCompaction = !0
      } [SF]() {
        const FF = this.tmpItems;
        this.tmpItems = this.items.slice(), this.deletedIndexes.length > 0 && (this.$reindexChildren(0, FF), this.deletedIndexes.length = 0)
      } [tF]() {
        const FF = this[JF] ?? this;
        FF._needsCompaction && (FF._needsCompaction = !1, FF.items = FF.items.filter((FF => void 0 !== FF)))
      } [YF](FF, cF, IF) {
        const KF = this[JF] ?? this,
          sF = KF.items;
        let AF = !1;
        for (let uF = 0; uF < sF.length; uF++) {
          const iF = sF[uF];
          FF.has(uF) ? IF(iF) : (AF = !0, cF(iF, uF), KF[QF](uF))
        }
        AF && KF[tF]()
      }
      toArray() {
        return this.items.slice(0)
      }
      toJSON() {
        return this.toArray().map((FF => "function" === typeof FF.toJSON ? FF.toJSON() : FF))
      }
      clone(FF) {
        let cF;
        return FF ? (cF = new IK, cF.push(...this.items)) : cF = new IK(...this.map((FF => FF[zF] ? FF.clone() : FF))), cF
      }
    }
    pc("array", {
      constructor: IK
    });
    class KK {
      keyByIndex = new Map;
      indexByKey = Object.create(null);
      nextIndex = 0;
      snapshots;
      indexOf(FF) {
        const cF = this.indexByKey[FF];
        return void 0 === cF ? void 0 : cF
      }
      assign(FF) {
        const cF = this.nextIndex++;
        return this.indexByKey[FF] = cF, this.keyByIndex.set(cF, FF), cF
      }
      snapshot(FF, cF) {
        (this.snapshots ??= new Map).set(FF, cF)
      }
      forgetSnapshot(FF) {
        this.snapshots?.delete(FF)
      }
      snapshotAt(FF) {
        return this.snapshots?.get(FF)
      }
      setIndex(FF, cF) {
        this.keyByIndex.set(FF, cF), this.indexByKey[cF] = FF
      }
      keyOf(FF) {
        return this.keyByIndex.get(FF)
      }
      cleanupAfterEncode() {
        if (void 0 !== this.snapshots) {
          for (const [FF] of this.snapshots) {
            const cF = this.keyByIndex.get(FF);
            void 0 !== cF && (delete this.indexByKey[cF], this.keyByIndex.delete(FF))
          }
          this.snapshots.clear()
        }
      }
      reset() {
        this.indexByKey = Object.create(null), this.keyByIndex.clear(), this.snapshots?.clear(), this.nextIndex = 0
      }
    }
    class sK {
      [zF];
      [iF];
      childType;
      [BF];
      $items = new Map;
      journal = new KK;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(FF) {
        (this._stream ??= ec()).maxPerTick = FF
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(FF) {
        (this._stream ??= ec()).priority = FF
      }
      get $indexes() {
        return this.journal.keyByIndex
      }
      get _collectionIndexes() {
        return this.journal.indexByKey
      }
      static[oF] = dI;
      static[rF] = EI;
      static COLLECTION_KIND = hI;
      static[GF](FF, cF, IF) {
        if (!IF || "string" === typeof FF[BF]) return !0;
        const KF = FF[kF](cF) ?? FF.journal.snapshotAt(cF);
        return IF.isChangeTreeVisible(KF[zF])
      }
      static is(FF) {
        return void 0 !== FF.map
      }
      constructor(FF) {
        if (Object.defineProperty(this, zF, {
            value: new xI(this),
            enumerable: !1,
            writable: !0
          }), this[BF] = void 0, FF)
          if (FF instanceof Map || FF instanceof sK) FF.forEach(((FF, cF) => this.set(cF, FF)));
          else
            for (const cF in FF) this.set(cF, FF[cF])
      }
      static initializeForDecoder() {
        const FF = Object.create(sK.prototype);
        return FF.$items = new Map, FF.journal = new KK, FF[BF] = void 0, qI(FF), FF
      } [Symbol.iterator]() {
        return this.$items[Symbol.iterator]()
      }
      get[Symbol.toStringTag]() {
        return this.$items[Symbol.toStringTag]
      }
      static get[Symbol.species]() {
        return sK
      }
      set(FF, cF) {
        if (void 0 === cF || null === cF) throw new Error(`MapSchema#set('${FF}', ${cF}): trying to set ${cF} value on '${FF}'.`);
        "object" === typeof cF && this[BF] && vI(cF, this[BF], this, FF), FF = FF.toString();
        const IF = this[zF],
          KF = void 0 !== cF[zF],
          AF = this.journal;
        let uF, iF = AF.indexOf(FF);
        if (void 0 !== iF) {
          uF = sF.REPLACE;
          const IF = this.$items.get(FF);
          if (IF === cF) return;
          KF && (uF = sF.DELETE_AND_ADD, void 0 !== IF && IF[zF].root?.remove(IF[zF])), void 0 !== AF.snapshotAt(iF) && AF.forgetSnapshot(iF)
        } else iF = AF.assign(FF), uF = sF.ADD;
        return this.$items.set(FF, cF), uF === sF.ADD && IF.isStreamCollection ? void 0 !== IF.root && Lc(this, IF.root, iF) : IF.change(iF, uF), KF && cF[zF].setParent(this, IF.root, iF), this
      }
      get(FF) {
        return this.$items.get(FF)
      }
      getOrInsert(FF, cF) {
        return this.$items.has(FF) ? this.$items.get(FF) : (this.set(FF, cF), cF)
      }
      getOrInsertComputed(FF, cF) {
        if (this.$items.has(FF)) return this.$items.get(FF);
        const IF = cF(FF);
        return this.set(FF, IF), IF
      }
      delete(FF) {
        if (!this.$items.has(FF)) return !1;
        const cF = this.journal.indexOf(FF),
          IF = this.$items.get(FF),
          KF = this[zF];
        if (KF.isStreamCollection) {
          const sF = KF.root;
          let AF = !1;
          return void 0 !== sF && (AF = Cc(this, sF, this[iF], cF)), void 0 !== IF?.[zF] && sF?.remove(IF[zF]), this.$items.delete(FF), AF || this.journal.snapshot(cF, IF), !0
        }
        return this.journal.snapshot(cF, IF), KF.delete(cF), this.$items.delete(FF)
      }
      clear() {
        const FF = this[zF];
        FF.discard(), FF.forEachChild(((cF, IF) => {
          FF.root?.remove(cF)
        })), this.journal.reset(), this.$items.clear(), FF.operation(sF.CLEAR)
      } [VF]() {
        const FF = this[zF];
        if (FF.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed MapSchema (pooling not supported).");
        this.$items.forEach((FF => FF?.[VF]?.())), this.$items.clear(), this.journal.reset(), FF.recycle(), this[iF] = void 0
      }
      has(FF) {
        return this.$items.has(FF)
      }
      forEach(FF) {
        this.$items.forEach(FF)
      }
      entries() {
        return this.$items.entries()
      }
      keys() {
        return this.$items.keys()
      }
      values() {
        return this.$items.values()
      }
      get size() {
        return this.$items.size
      }
      pauseTracking() {
        this[zF].pause()
      }
      resumeTracking() {
        this[zF].resume()
      }
      untracked(FF) {
        return this[zF].untracked(FF)
      }
      get isTrackingPaused() {
        return this[zF].paused
      }
      setIndex(FF, cF) {
        this.journal.setIndex(FF, cF)
      }
      getIndex(FF) {
        return this.journal.keyOf(FF)
      } [kF](FF) {
        const cF = this.journal.keyOf(FF);
        return void 0 !== cF ? this.$items.get(cF) : void 0
      } [QF](FF) {
        const cF = this.journal.keyOf(FF);
        void 0 !== cF && (this.$items.delete(cF), this.journal.keyByIndex.delete(FF))
      } [YF](FF, cF, IF) {
        let KF = null;
        if (this.$items.forEach(((sF, AF) => {
            FF.has(AF) ? IF(sF) : ((KF ??= new Set).add(AF), cF(sF, AF))
          })), null !== KF) {
          KF.forEach((FF => {
            this.$items.delete(FF), delete this.journal.indexByKey[FF]
          }));
          const FF = [];
          this.journal.keyByIndex.forEach(((cF, IF) => {
            KF.has(cF) && FF.push(IF)
          }));
          for (let cF = 0; cF < FF.length; cF++) this.journal.keyByIndex.delete(FF[cF])
        }
      } [SF]() {
        this.journal.cleanupAfterEncode()
      }
      _dropView(FF) {
        Pc(this, FF)
      }
      _unregister() {}
      toJSON() {
        return Object.fromEntries(Array.from(this, (FF => {
          let [cF, IF] = FF;
          return [cF, "function" === typeof IF.toJSON ? IF.toJSON() : IF]
        })))
      }
      clone(FF) {
        let cF;
        return FF ? cF = Object.assign(new sK, this) : (cF = new sK, this.forEach(((FF, IF) => {
          FF[zF] ? cF.set(IF, FF.clone()) : cF.set(IF, FF)
        }))), cF
      }
    }
    pc("map", {
      constructor: sK
    });
    class AK {
      [zF];
      [iF];
      [BF];
      $items = new Map;
      deletedItems = {};
      $refId = 0;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(FF) {
        (this._stream ??= ec()).maxPerTick = FF
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(FF) {
        (this._stream ??= ec()).priority = FF
      }
      static[oF] = XI;
      static[rF] = EI;
      static COLLECTION_KIND = ZI;
      static[GF](FF, cF, IF) {
        return !IF || "string" === typeof FF[BF] || IF.isChangeTreeVisible((FF[kF](cF) ?? FF.deletedItems[cF])[zF])
      }
      static is(FF) {
        return void 0 !== FF.collection
      }
      constructor(FF) {
        Object.defineProperty(this, zF, {
          value: new xI(this),
          enumerable: !1,
          writable: !0
        }), this[BF] = void 0, FF && FF.forEach((FF => this.add(FF)))
      }
      static initializeForDecoder() {
        const FF = Object.create(AK.prototype);
        return FF.$items = new Map, FF.deletedItems = {}, FF.$refId = 0, FF[BF] = void 0, qI(FF), FF
      }
      add(FF) {
        const cF = this.$refId++,
          IF = this[zF];
        return this.$items.set(cF, FF), IF.isStreamCollection ? void 0 !== IF.root && Lc(this, IF.root, cF) : IF.change(cF), void 0 !== FF[zF] && FF[zF].setParent(this, IF.root, cF), cF
      }
      at(FF) {
        const cF = Array.from(this.$items.keys())[FF];
        return this.$items.get(cF)
      }
      entries() {
        return this.$items.entries()
      }
      delete(FF) {
        const cF = this.$items.entries();
        let IF, KF;
        for (;
          (KF = cF.next()) && !KF.done;)
          if (FF === KF.value[1]) {
            IF = KF.value[0];
            break
          } if (void 0 === IF) return !1;
        const sF = this[zF];
        if (sF.isStreamCollection) {
          const FF = sF.root,
            cF = this.$items.get(IF);
          return void 0 !== FF && Cc(this, FF, this[iF], IF), void 0 !== cF?.[zF] && FF?.remove(cF[zF]), this.deletedItems[IF] = cF, this.$items.delete(IF)
        }
        return this.deletedItems[IF] = sF.delete(IF), this.$items.delete(IF)
      }
      clear() {
        const FF = this[zF];
        FF.discard(), FF.forEachChild(((cF, IF) => {
          FF.root?.remove(cF)
        })), this.$items.clear(), FF.operation(sF.CLEAR)
      } [VF]() {
        const FF = this[zF];
        if (FF.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed CollectionSchema (pooling not supported).");
        this.$items.forEach((FF => FF?.[VF]?.())), this.$items.clear(), this.deletedItems = {}, this.$refId = 0, FF.recycle(), this[iF] = void 0
      }
      has(FF) {
        return Array.from(this.$items.values()).some((cF => cF === FF))
      }
      forEach(FF) {
        this.$items.forEach(((cF, IF, KF) => FF(cF, IF, this)))
      }
      values() {
        return this.$items.values()
      }
      get size() {
        return this.$items.size
      }
      pauseTracking() {
        this[zF].pause()
      }
      resumeTracking() {
        this[zF].resume()
      }
      untracked(FF) {
        return this[zF].untracked(FF)
      }
      get isTrackingPaused() {
        return this[zF].paused
      } [Symbol.iterator]() {
        return this.$items.values()
      }
      setIndex(FF, cF) {}
      getIndex(FF) {
        return FF
      } [kF](FF) {
        return this.$items.get(FF)
      } [QF](FF) {
        this.$items.delete(FF)
      } [YF](FF, cF, IF) {
        let KF = null;
        if (this.$items.forEach(((sF, AF) => {
            FF.has(AF) ? IF(sF) : ((KF ??= []).push(AF), cF(sF, AF))
          })), null !== KF)
          for (let sF = 0; sF < KF.length; sF++) this[QF](KF[sF])
      } [SF]() {
        for (const FF in this.deletedItems) delete this.deletedItems[FF]
      }
      _dropView(FF) {
        Pc(this, FF)
      }
      _unregister() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const FF = [];
        return this.forEach(((cF, IF) => {
          FF.push("function" === typeof cF.toJSON ? cF.toJSON() : cF)
        })), FF
      }
      clone(FF) {
        let cF;
        return FF ? cF = Object.assign(new AK, this) : (cF = new AK, this.forEach((FF => {
          FF[zF] ? cF.add(FF.clone()) : cF.add(FF)
        }))), cF
      }
    }
    pc("collection", {
      constructor: AK
    });
    class uK {
      [zF];
      [iF];
      [BF];
      $items = new Map;
      deletedItems = {};
      $refId = 0;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(FF) {
        (this._stream ??= ec()).maxPerTick = FF
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(FF) {
        (this._stream ??= ec()).priority = FF
      }
      static[oF] = XI;
      static[rF] = EI;
      static COLLECTION_KIND = nI;
      static[GF](FF, cF, IF) {
        return !IF || "string" === typeof FF[BF] || IF.isVisible((FF[kF](cF) ?? FF.deletedItems[cF])[zF])
      }
      static is(FF) {
        return void 0 !== FF.set
      }
      constructor(FF) {
        Object.defineProperty(this, zF, {
          value: new xI(this),
          enumerable: !1,
          writable: !0
        }), this[BF] = void 0, FF && FF.forEach((FF => this.add(FF)))
      }
      static initializeForDecoder() {
        const FF = Object.create(uK.prototype);
        return FF.$items = new Map, FF.deletedItems = {}, FF.$refId = 0, FF[BF] = void 0, qI(FF), FF
      }
      add(FF) {
        if (this.has(FF)) return !1;
        const cF = this.$refId++,
          IF = this[zF];
        return this.$items.set(cF, FF), IF.isStreamCollection ? void 0 !== IF.root && Lc(this, IF.root, cF) : IF.change(cF, sF.ADD), void 0 !== FF[zF] && FF[zF].setParent(this, IF.root, cF), cF
      }
      entries() {
        return this.$items.entries()
      }
      delete(FF) {
        const cF = this.$items.entries();
        let IF, KF;
        for (;
          (KF = cF.next()) && !KF.done;)
          if (FF === KF.value[1]) {
            IF = KF.value[0];
            break
          } if (void 0 === IF) return !1;
        const sF = this[zF];
        if (sF.isStreamCollection) {
          const FF = sF.root,
            cF = this.$items.get(IF);
          return void 0 !== FF && Cc(this, FF, this[iF], IF), void 0 !== cF?.[zF] && FF?.remove(cF[zF]), this.deletedItems[IF] = cF, this.$items.delete(IF)
        }
        return this.deletedItems[IF] = sF.delete(IF), this.$items.delete(IF)
      }
      clear() {
        const FF = this[zF];
        FF.discard(), this.$items.clear(), FF.operation(sF.CLEAR)
      } [VF]() {
        const FF = this[zF];
        if (FF.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed SetSchema (pooling not supported).");
        this.$items.forEach((FF => FF?.[VF]?.())), this.$items.clear(), this.deletedItems = {}, this.$refId = 0, FF.recycle(), this[iF] = void 0
      }
      has(FF) {
        const cF = this.$items.values();
        let IF, KF = !1;
        for (;
          (IF = cF.next()) && !IF.done;)
          if (FF === IF.value) {
            KF = !0;
            break
          } return KF
      }
      forEach(FF) {
        this.$items.forEach(((cF, IF, KF) => FF(cF, IF, this)))
      }
      values() {
        return this.$items.values()
      }
      get size() {
        return this.$items.size
      }
      pauseTracking() {
        this[zF].pause()
      }
      resumeTracking() {
        this[zF].resume()
      }
      untracked(FF) {
        return this[zF].untracked(FF)
      }
      get isTrackingPaused() {
        return this[zF].paused
      } [Symbol.iterator]() {
        return this.$items.values()
      }
      setIndex(FF, cF) {}
      getIndex(FF) {
        return FF
      } [kF](FF) {
        return this.$items.get(FF)
      } [QF](FF) {
        this.$items.delete(FF)
      } [YF](FF, cF, IF) {
        let KF = null;
        if (this.$items.forEach(((sF, AF) => {
            FF.has(AF) ? IF(sF) : ((KF ??= []).push(AF), cF(sF, AF))
          })), null !== KF)
          for (let sF = 0; sF < KF.length; sF++) this[QF](KF[sF])
      } [SF]() {
        for (const FF in this.deletedItems) delete this.deletedItems[FF]
      }
      _dropView(FF) {
        Pc(this, FF)
      }
      _unregister() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const FF = [];
        return this.forEach(((cF, IF) => {
          FF.push("function" === typeof cF.toJSON ? cF.toJSON() : cF)
        })), FF
      }
      clone(FF) {
        let cF;
        return FF ? cF = Object.assign(new uK, this) : (cF = new uK, this.forEach((FF => {
          FF[zF] ? cF.add(FF.clone()) : cF.add(FF)
        }))), cF
      }
    }
    pc("set", {
      constructor: uK
    });
    class iK {
      [zF];
      [iF];
      [BF];
      $items = new Map;
      $nextPosition = 0;
      _itemIndex = new Map;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(FF) {
        (this._stream ??= ec()).maxPerTick = FF
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(FF) {
        (this._stream ??= ec()).priority = FF
      }
      static $isStream = !0;
      static[oF] = XI;
      static[rF] = EI;
      static COLLECTION_KIND = jI;
      static[GF](FF, cF, IF) {
        if (!IF) return !0;
        const KF = FF[kF](cF);
        return void 0 !== KF && IF.isVisible(KF[zF])
      }
      static is(FF) {
        return FF && void 0 !== FF.stream
      }
      constructor() {
        Object.defineProperty(this, zF, {
          value: new xI(this),
          enumerable: !1,
          writable: !0
        }), this[BF] = void 0
      }
      static initializeForDecoder() {
        const FF = Object.create(iK.prototype);
        return FF.$items = new Map, FF.$nextPosition = 0, FF._itemIndex = new Map, FF[BF] = void 0, qI(FF), FF
      }
      add(FF) {
        if (this._itemIndex.has(FF)) return -1;
        const cF = this.$nextPosition++;
        this.$items.set(cF, FF), this._itemIndex.set(FF, cF);
        const IF = this[zF].root;
        return void 0 !== FF[zF] && FF[zF].setParent(this, IF, cF), void 0 !== IF && Lc(this, IF, cF), cF
      }
      remove(FF) {
        const cF = this._itemIndex.get(FF);
        if (void 0 === cF) return !1;
        this._itemIndex.delete(FF), this.$items.delete(cF);
        const IF = this[zF].root;
        return void 0 !== IF && (Cc(this, IF, this[iF], cF), void 0 !== FF[zF] && IF.remove(FF[zF])), !0
      }
      has(FF) {
        return this._itemIndex.has(FF)
      }
      clear() {
        const FF = this[zF].root;
        if (void 0 !== FF) {
          ! function(FF, cF, IF) {
            const KF = FF._stream;
            if (void 0 !== KF) {
              KF.broadcastPending.clear();
              for (const FF of KF.sentBroadcast) KF.broadcastDeletes.add(FF);
              KF.sentBroadcast.clear(), cF.forEachActiveView((FF => {
                KF.pendingByView.get(FF.id)?.clear();
                const cF = KF.sentByView.get(FF.id);
                if (void 0 !== cF && cF.size > 0) {
                  let KF = FF.changes.get(IF);
                  void 0 === KF && (KF = new Map, FF.changes.set(IF, KF));
                  for (const FF of cF) KF.set(FF, sF.DELETE);
                  cF.clear()
                }
              }))
            }
          }(this, FF, this[iF]);
          for (const cF of this.$items.values()) void 0 !== cF[zF] && FF.remove(cF[zF])
        }
        this.$items.clear(), this._itemIndex.clear()
      }
      forEach(FF) {
        for (const [cF, IF] of this.$items) FF(IF, cF, this)
      }
      values() {
        return this.$items.values()
      }
      entries() {
        return this.$items.entries()
      } [Symbol.iterator]() {
        return this.$items.values()
      }
      get size() {
        return this.$items.size
      }
      get length() {
        return this.$items.size
      }
      setIndex(FF, cF) {}
      getIndex(FF) {
        return FF
      } [kF](FF) {
        return this.$items.get(FF)
      } [QF](FF) {
        const cF = this.$items.get(FF);
        void 0 !== cF && (this._itemIndex.delete(cF), this.$items.delete(FF))
      } [YF]() {} [SF]() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const FF = [];
        return this.forEach((cF => {
          FF.push("function" === typeof cF?.toJSON ? cF.toJSON() : cF)
        })), FF
      }
      clone(FF) {
        if (FF) {
          return Object.assign(new iK, this)
        }
        const cF = new iK;
        return cF.maxPerTick = this.maxPerTick, this.forEach((FF => {
          cF.add("function" === typeof FF?.clone ? FF.clone() : FF)
        })), cF
      }
      _dropView(FF) {
        Pc(this, FF)
      }
      _unregister() {}
    }
    pc("stream", {
      constructor: iK
    });
    class bK {
      [pF] = !0;
      _type;
      _default = void 0;
      _hasDefault = !1;
      _view = void 0;
      _unreliable = !1;
      _patchOnly = !1;
      _deprecated = !1;
      _deprecatedThrows = !0;
      _fullStateOnly = !1;
      _stream = !1;
      _optional = !1;
      _noSync = !1;
      _streamPriority = void 0;
      constructor(FF) {
        this._type = FF
      }
      default (FF) {
        return this._default = FF, this._hasDefault = !0, this
      }
      view(FF) {
        return this._view = FF ?? -1, this
      }
      unreliable() {
        return this._unreliable = !0, this
      }
      patchOnly() {
        return this._patchOnly = !0, this
      }
      fullStateOnly() {
        return this._fullStateOnly = !0, this
      }
      noSync() {
        return this._noSync = !0, this
      }
      stream() {
        const FF = this._type;
        if (FF && "object" === typeof FF && void 0 !== FF.array) throw new Error(Mc);
        return this._stream = !0, this
      }
      priority(FF) {
        return this._streamPriority = FF, this
      }
      deprecated() {
        let FF = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this._deprecated = !0, this._deprecatedThrows = FF, this
      }
      optional() {
        return this._optional = !0, this
      }
      toDefinition() {
        return {
          type: this._type,
          default: this._default,
          hasDefault: this._hasDefault,
          view: this._view,
          unreliable: this._unreliable,
          patchOnly: this._patchOnly,
          deprecated: this._deprecated,
          deprecatedThrows: this._deprecatedThrows,
          fullStateOnly: this._fullStateOnly,
          stream: this._stream,
          optional: this._optional,
          noSync: this._noSync,
          streamPriority: this._streamPriority
        }
      }
    }

    function oK(FF) {
      return null != FF && !0 === FF[pF]
    }

    function rK(FF) {
      return () => new bK(FF)
    }

    function GK(FF) {
      if (oK(FF)) {
        const cF = FF._type;
        throw new Error(`t.array/map/set/collection(): a t.* builder is not a valid element type \u2014 ${"string"===typeof cF?`use the type name instead: t.array("${cF}")`:'collections accept a Schema class or a primitive type name ("string", "number", \u2026)'}.`)
      }
      return FF
    }

    function kK(FF) {
      return new bK({
        quantized: dc(FF)
      })
    }
    const QK = Object.freeze({
        string: rK("string"),
        number: rK("number"),
        boolean: rK("boolean"),
        int8: rK("int8"),
        uint8: rK("uint8"),
        int16: rK("int16"),
        uint16: rK("uint16"),
        int32: rK("int32"),
        uint32: rK("uint32"),
        int64: rK("int64"),
        uint64: rK("uint64"),
        float32: rK("float32"),
        float64: rK("float64"),
        bigint64: rK("bigint64"),
        biguint64: rK("biguint64"),
        ref: FF => new bK(FF),
        array: FF => new bK({
          array: GK(FF)
        }),
        map: FF => new bK({
          map: GK(FF)
        }),
        set: FF => new bK({
          set: GK(FF)
        }),
        collection: FF => new bK({
          collection: GK(FF)
        }),
        stream: FF => {
          const cF = new bK({
            stream: GK(FF)
          });
          return cF._stream = !0, cF
        },
        quantized: kK,
        angle: FF => kK({
          min: 0,
          max: 2 * Math.PI,
          mode: "wrap",
          bits: FF?.bits ?? 16
        })
      }),
      YK = -1;

    function zK(FF) {
      return Oc.register(FF), FF
    }

    function BK() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : YK;
      return function(cF, IF) {
        const KF = Nc.initialize(cF.constructor);
        Nc.setTag(KF, IF, FF)
      }
    }

    function JK(FF, cF) {
      const IF = Nc.initialize(FF.constructor);
      Nc.setUnreliable(IF, cF)
    }

    function SK(FF, cF) {
      const IF = Nc.initialize(FF.constructor);
      Nc.setPatchOnly(IF, cF)
    }

    function VK(FF, cF) {
      const IF = Nc.initialize(FF.constructor);
      Nc.setFullStateOnly(IF, cF)
    }

    function tK(FF, cF) {
      return function(IF, KF) {
        const sF = IF.constructor;
        if (!FF) throw new Error(`${sF.name}: @type() reference provided for "${KF}" is undefined. Make sure you don't have any circular dependencies.`);
        FF = hc(FF, `${sF.name}.${KF}`), Oc.register(sF);
        const AF = Object.getPrototypeOf(sF)[Symbol.metadata],
          uF = Nc.initialize(sF);
        let iF = uF[KF];
        if (void 0 !== uF[iF]) {
          if (uF[iF].deprecated) return;
          if (void 0 !== uF[iF].type) {
            const FF = new Error(`@colyseus/schema: Duplicate '${KF}' definition on '${sF.name}'.\nCheck @type() annotation`);
            throw new Error(`${FF.message} ${FF.stack.split("\n")[4].trim()}`)
          }
        } else iF = uF[DF] ?? (AF && AF[DF]) ?? -1, iF++;
        if (cF && cF.manual) Nc.addField(uF, iF, KF, FF, {
          enumerable: !0,
          configurable: !0,
          writable: !0
        });
        else {
          const {
            complexTypeKlass: cF,
            childType: IF
          } = Uc(FF);
          Nc.addField(uF, iF, KF, FF, pK(KF, iF, IF, cF))
        }
        uF[fF][KF] && Object.defineProperty(IF, KF, uF[fF][KF]), ("string" === typeof FF || Xc(FF)) && (uF[eF] || Object.defineProperty(uF, eF, {
          value: [],
          enumerable: !1,
          configurable: !0,
          writable: !0
        }), uF[eF][iF] = "string" === typeof FF ? cc[FF] : Hc(FF.quantized))
      }
    }
    const RK = {
      number: "number",
      int8: "number",
      uint8: "number",
      int16: "number",
      uint16: "number",
      int32: "number",
      uint32: "number",
      int64: "number",
      uint64: "number",
      float32: "number",
      float64: "number",
      bigint64: "bigint",
      biguint64: "bigint",
      string: "string",
      boolean: "boolean"
    };

    function pK(FF, cF, IF, KF) {
      let AF;
      return AF = KF ? function(FF, cF, IF, KF) {
        const AF = KF.constructor === IK,
          uF = KF.constructor === sK;
        return function(FF) {
          const KF = this[RF],
            iF = KF[cF];
          if (FF !== iF) {
            if (void 0 !== FF && null !== FF) {
              if (!AF || FF instanceof IK)
                if (!uF || FF instanceof sK) FF[BF] = IF;
                else {
                  const cF = new sK;
                  if (cF[BF] = IF, FF instanceof Map) FF.forEach(((FF, IF) => cF.set(IF, FF)));
                  else
                    for (const IF in FF) cF.set(IF, FF[IF]);
                  FF = cF
                }
              else {
                const cF = new IK;
                cF[BF] = IF, cF.push(...FF), FF = cF
              }
              const KF = this[zF],
                oF = this.constructor;
              void 0 !== iF && null !== iF && iF[zF] ? (KF.root?.remove(iF[zF]), oF[bF](KF, cF, sF.DELETE_AND_ADD)) : oF[bF](KF, cF, sF.ADD), FF[zF]?.setParent(this, KF.root, cF)
            } else void 0 !== iF && null !== iF && this[zF].delete(cF);
            KF[cF] = FF
          }
        }
      }(0, cF, IF, KF) : "string" === typeof IF ? function(FF, cF, IF) {
        const KF = RK[IF],
          AF = "string" === IF,
          uF = "boolean" === IF;
        return function(IF) {
          const iF = this[RF],
            oF = iF[cF];
          if (IF !== oF) {
            if (void 0 !== IF && null !== IF) {
              if (!uF && void 0 !== KF && typeof IF !== KF && (!AF || null !== IF)) {
                const cF = IF && IF.constructor ? ` (${IF.constructor.name})` : "";
                throw new WI(`a '${KF}' was expected, but '${JSON.stringify(IF)}'${cF} was provided in ${this.constructor.name}#${FF}`)
              }
              this.constructor[bF](this[zF], cF, sF.ADD)
            } else void 0 !== oF && null !== oF && this[zF].delete(cF);
            iF[cF] = IF
          }
        }
      }(FF, cF, IF) : Xc(IF) ? function(FF, cF, IF) {
        return function(KF) {
          const AF = this[RF],
            uF = AF[cF];
          if (void 0 !== KF && null !== KF) {
            if ("number" !== typeof KF) throw new WI(`a 'number' was expected, but '${JSON.stringify(KF)}' was provided in ${this.constructor.name}#${FF}`);
            if ((KF = lc(IF, yc(IF, KF))) === uF) return;
            this.constructor[bF](this[zF], cF, sF.ADD)
          } else {
            if (KF === uF) return;
            void 0 !== uF && null !== uF && this[zF].delete(cF)
          }
          AF[cF] = KF
        }
      }(FF, cF, IF.quantized) : function(FF, cF, IF) {
        return function(KF) {
          const AF = this[RF],
            uF = AF[cF];
          if (KF !== uF) {
            if (void 0 !== KF && null !== KF) {
              vI(KF, IF, this, FF);
              const AF = this[zF],
                iF = this.constructor;
              void 0 !== uF && null !== uF && uF[zF] ? (AF.root?.remove(uF[zF]), iF[bF](AF, cF, sF.DELETE_AND_ADD)) : iF[bF](AF, cF, sF.ADD), KF[zF]?.setParent(this, AF.root, cF)
            } else void 0 !== uF && null !== uF && this[zF].delete(cF);
            AF[cF] = KF
          }
        }
      }(FF, cF, IF), {
        get: function() {
          return this[RF][cF]
        },
        set: AF,
        enumerable: !0,
        configurable: !0
      }
    }

    function fK() {
      let FF = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      return function(cF, IF) {
        const KF = Nc.initialize(cF.constructor);
        Nc.setDeprecated(KF, IF), FF && (KF[fF] ??= {}, KF[fF][IF] = {
          get: function() {
            throw new Error(`${IF} is deprecated.`)
          },
          set: function(FF) {},
          enumerable: !1,
          configurable: !0
        }, Object.defineProperty(cF, IF, KF[fF][IF]))
      }
    }
    let MK = !1;

    function eK(FF, cF, IF) {
      MK || (MK = !0, console.warn("@colyseus/schema: defineTypes() is deprecated and will be removed in a future release. Use schema() with t.* field builders instead \u2192 https://docs.colyseus.io/state/schema"));
      for (let KF in cF) tK(cF[KF], IF)(FF.prototype, KF);
      return FF
    }

    function DK(FF, cF) {
      let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : CK;
      if (null == FF || "object" !== typeof FF) throw new Error(`schema(): first argument must be a fields object (got ${typeof FF}).`);
      const KF = {},
        sF = {},
        AF = {},
        uF = {},
        iF = (FF, cF) => {
          if (cF.hasDefault)((FF, cF) => {
            "function" === typeof cF ? uF[FF] = cF : cF && "function" === typeof cF.clone ? uF[FF] = () => cF.clone() : AF[FF] = cF
          })(FF, cF.default);
          else if (!cF.optional) {
            const IF = function(FF) {
              if (FF && "object" === typeof FF) {
                if (void 0 !== FF.array) return () => new IK;
                if (void 0 !== FF.map) return () => new sK;
                if (void 0 !== FF.set) return () => new uK;
                if (void 0 !== FF.collection) return () => new AK;
                if (void 0 !== FF.stream) return () => new iK
              } else if ("function" === typeof FF && CK.is(FF) && (!FF.prototype.initialize || 0 === FF.prototype.initialize.length)) return () => new FF
            }(cF.type);
            IF && (uF[FF] = IF)
          }
        },
        bF = {},
        oF = [],
        rF = [],
        GF = {},
        kF = [],
        QF = [],
        YF = {},
        zF = [];
      for (const RF in FF) {
        const IF = FF[RF],
          AF = `schema(${cF?`'${cF}'`:""}): field '${RF}'`;
        if (oK(IF)) {
          const FF = IF.toDefinition();
          if (FF.noSync) {
            if (void 0 !== FF.view || FF.unreliable || FF.patchOnly || FF.fullStateOnly || FF.stream) throw new Error(`${AF} uses .noSync() together with a sync-only modifier (.view/.unreliable/.patchOnly/.fullStateOnly/.stream). A local-only field cannot be synchronized.`);
            iF(RF, FF);
            continue
          }
          if (FF.patchOnly && FF.fullStateOnly) throw new Error(`${AF} uses .patchOnly() together with .fullStateOnly(). Those are the only two delivery channels, so the field would never reach a client \u2014 use .noSync() if that is intended.`);
          const cF = hc(FF.type, AF);
          if ("function" === typeof cF && !CK.is(cF)) throw new Error(`${AF} is a synced ref to non-Schema class '${cF.name||"(anonymous)"}' \u2014 use .noSync(), or Metadata.setFields().`);
          KF[RF] = cF, void 0 !== FF.view && (bF[RF] = FF.view), FF.unreliable && oF.push(RF), FF.patchOnly && rF.push(RF), FF.deprecated && (GF[RF] = FF.deprecatedThrows), FF.fullStateOnly && kF.push(RF), FF.stream && QF.push(RF), void 0 !== FF.streamPriority && (YF[RF] = FF.streamPriority), FF.optional && zF.push(RF), iF(RF, FF)
        } else {
          if ("function" !== typeof IF) throw new Error(`${AF} must be a t.* builder, Schema subclass, or method (got ${typeof IF}).`);
          CK.is(IF) ? (KF[RF] = IF, IF.prototype.initialize && 0 !== IF.prototype.initialize.length || (uF[RF] = () => new IF)) : sF[RF] = IF
        }
      }
      const BF = FF => {
          for (const cF in AF) FF[cF] = AF[cF];
          for (const cF in uF) FF[cF] = uF[cF]()
        },
        JF = () => {
          const FF = {};
          return BF(FF), FF
        },
        SF = "function" === typeof sF.initialize,
        VF = sF.initialize ?? IF._initialize,
        tF = class extends IF {
          constructor() {
            for (var FF = arguments.length, cF = new Array(FF), IF = 0; IF < FF; IF++) cF[IF] = arguments[IF];
            const sF = cF[0];
            void 0 === sF ? (super(), BF(this)) : super(Object.assign(JF(), SF ? (FF => {
              const cF = Object.keys(KF),
                IF = {};
              for (const KF in FF) cF.includes(KF) || (IF[KF] = FF[KF]);
              return IF
            })(sF) : sF)), VF && new.target === tF && VF.apply(this, cF)
          }
        };
      cF && Object.defineProperty(tF, "name", {
        value: cF
      }), Nc.setFields(tF, KF), tF._getDefaultValues = JF, tF._initialize = VF, Object.assign(tF.prototype, sF);
      for (const RF in bF) BK(bF[RF])(tF.prototype, RF);
      for (const RF of oF) JK(tF.prototype, RF);
      for (const RF of rF) SK(tF.prototype, RF);
      for (const RF in GF) fK(GF[RF])(tF.prototype, RF);
      if (kF.length > 0 || QF.length > 0) {
        const FF = tF[Symbol.metadata];
        for (const cF of kF) Nc.setFullStateOnly(FF, cF);
        for (const cF of QF) Nc.setStream(FF, cF);
        for (const cF in YF) Nc.setStreamPriority(FF, cF, YF[cF])
      }
      if (zF.length > 0) {
        const FF = tF[Symbol.metadata];
        for (const cF of zF) FF[FF[cF]].optional = !0
      }
      return tF.extend = (FF, cF) => DK(FF, cF, tF), tF
    }

    function LK(FF) {
      const cF = FF[zF].root,
        IF = {
          ops: {},
          refs: []
        };
      let KF = cF.changes.next;
      for (; KF;) {
        const FF = KF.changeTree;
        void 0 !== FF ? (IF.refs.push(`refId#${FF.ref[iF]}`), FF.forEach(((FF, cF) => {
          if (FF < 0 || !cF) return;
          const KF = sF[cF];
          IF.ops[KF] || (IF.ops[KF] = 0), IF.ops[KF]++
        })), KF = KF.next) : KF = KF.next
      }
      return IF
    }
    class CK {
      static[oF] = TI;
      static[rF] = wI;
      [iF];
      [RF];
      static initialize(FF) {
        Object.defineProperty(FF, zF, {
          value: new xI(FF),
          enumerable: !1,
          writable: !0
        }), FF[RF] = []
      }
      static initializeForDecoder() {
        const FF = Object.create(this.prototype);
        return qI(FF), FF[RF] = [], FF
      }
      static reset(FF) {
        const cF = FF?.[zF];
        if (void 0 === cF || "function" !== typeof cF.recycle) throw new Error("@colyseus/schema: Schema.reset() requires a tracked (encoder-side) instance.");
        if (void 0 !== cF.extraParents) throw new Error(`@colyseus/schema: cannot reset a shared instance (${FF.constructor.name}) with multiple parents.`);
        FF[VF]()
      } [VF]() {
        const FF = this.constructor[Symbol.metadata],
          cF = FF?.[LF] ?? [],
          IF = this[RF];
        for (let KF = 0; KF < cF.length; KF++) {
          const FF = IF[cF[KF]];
          FF?.[VF]?.()
        }
        this[zF].recycle(), this[iF] = void 0
      }
      static is(FF) {
        const cF = FF[Symbol.metadata];
        return "object" === typeof cF && null !== cF
      }
      static isSchema(FF) {
        return "function" === typeof FF?.assign
      }
      static[bF](FF, cF) {
        let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : sF.ADD;
        FF.change(cF, IF)
      }
      static[GF](FF, cF, IF) {
        const KF = FF.constructor[Symbol.metadata],
          sF = KF[cF]?.tag;
        return void 0 === IF ? void 0 === sF : void 0 === sF || (sF === YK ? IF.isChangeTreeVisible(FF[zF]) : IF.hasTagOnTree(FF[zF], sF))
      }
      constructor(FF) {
        CK.initialize(this), FF && CK.assignProps(this, FF)
      }
      assign(FF) {
        return CK.assignProps(this, FF), this
      }
      static assignProps(FF, cF) {
        const IF = FF.constructor[Symbol.metadata];
        if (IF && void 0 !== IF[DF])
          for (let sF = 0; sF <= IF[DF]; sF++) {
            const KF = IF[sF];
            if (!KF) continue;
            const AF = cF[KF.name];
            void 0 !== AF && (FF[KF.name] = AF)
          }
        const KF = Object.keys(cF);
        for (let sF = 0; sF < KF.length; sF++) {
          const AF = KF[sF];
          IF && void 0 !== IF[AF] || (FF[AF] = cF[AF])
        }
      }
      restore(FF) {
        const cF = this.constructor[Symbol.metadata];
        for (const IF in cF) {
          const KF = cF[IF],
            sF = KF.name,
            AF = KF.type,
            uF = FF[sF];
          if (void 0 !== uF && null !== uF)
            if ("string" === typeof AF) this[sF] = uF;
            else if (CK.is(AF)) {
            const FF = new AF;
            FF.restore(uF), this[sF] = FF
          } else if ("object" === typeof AF) {
            const FF = Object.keys(AF)[0],
              cF = AF[FF];
            if ("map" === FF) {
              const FF = this[sF];
              for (const IF in uF)
                if (CK.is(cF)) {
                  const KF = new cF;
                  KF.restore(uF[IF]), FF.set(IF, KF)
                } else FF.set(IF, uF[IF])
            } else if ("array" === FF) {
              const FF = this[sF];
              for (let IF = 0; IF < uF.length; IF++)
                if (CK.is(cF)) {
                  const KF = new cF;
                  KF.restore(uF[IF]), FF.push(KF)
                } else FF.push(uF[IF])
            }
          }
        }
        return this
      }
      setDirty(FF, cF) {
        const IF = this.constructor[Symbol.metadata];
        this[zF].change(IF[IF[FF]].index, cF)
      }
      pauseTracking() {
        this[zF].pause()
      }
      resumeTracking() {
        this[zF].resume()
      }
      untracked(FF) {
        return this[zF].untracked(FF)
      }
      get isTrackingPaused() {
        return this[zF].paused
      }
      clone() {
        const FF = Object.create(this.constructor.prototype);
        CK.initialize(FF);
        const cF = this.constructor[Symbol.metadata];
        for (const IF in cF) {
          const KF = cF[IF].name;
          "object" === typeof this[KF] && "function" === typeof this[KF]?.clone ? FF[KF] = this[KF].clone() : FF[KF] = this[KF]
        }
        return FF
      }
      toJSON() {
        const FF = {},
          cF = this.constructor[Symbol.metadata];
        for (const IF in cF) {
          const KF = cF[IF],
            sF = KF.name;
          KF.deprecated || null === this[sF] || "undefined" === typeof this[sF] || (FF[sF] = "function" === typeof this[sF].toJSON ? this[sF].toJSON() : this[sF])
        }
        return FF
      }
      discardAllChanges() {
        this[zF].discardAll()
      } [kF](FF) {
        return this[this.constructor[Symbol.metadata][FF].name]
      } [QF](FF) {
        this[this.constructor[Symbol.metadata][FF].name] = void 0
      }
      static debugRefIds(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          KF = arguments.length > 3 ? arguments[3] : void 0,
          sF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "";
        const AF = cF ? ` - ${JSON.stringify(FF.toJSON())}` : "",
          uF = FF[zF],
          bF = FF[iF],
          oF = KF ? KF.root.refCount[bF] : uF.refCount,
          rF = oF > 1 ? ` [\xd7${oF}]` : "";
        let GF = `${function(FF){return new Array(FF).fill(0).map(((cF,IF)=>IF===FF-1?"\u2514\u2500 ":"   ")).join("")}(IF)}${sF}${FF.constructor.name} (refId: ${bF})${rF}${AF}\n`;
        return uF.forEachChild(((sF, AF) => {
          let uF = AF;
          "number" === typeof AF && FF.$indexes && (uF = FF.$indexes.get(AF) ?? AF);
          const iF = void 0 !== FF.forEach && void 0 !== uF ? `["${uF}"]: ` : "";
          GF += this.debugRefIds(sF.ref, cF, IF + 1, KF, iF)
        })), GF
      }
      static debugRefIdEncodingOrder(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "allChanges";
        const IF = [],
          KF = FF[zF];
        if ("changes" === cF) {
          let FF = KF.root.changes?.next;
          for (; FF;) FF.changeTree && IF.push(FF.changeTree.ref[iF]), FF = FF.next;
          return IF
        }
        const sF = "allFilteredChanges" === cF,
          AF = new Set,
          uF = FF => {
            AF.has(FF) || (AF.add(FF), FF.isFiltered === sF && IF.push(FF.ref[iF]), FF.forEachChild(((FF, cF) => uF(FF))))
          };
        return uF(KF), IF
      }
      static debugRefIdsFromDecoder(FF) {
        return this.debugRefIds(FF.state, !1, 0, FF)
      }
      static debugChanges(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const IF = FF[zF],
          KF = cF ? "allChanges" : "changes";
        let AF = `${FF.constructor.name} (${FF[iF]}) -> .${KF}:\n`;
        return cF ? IF.forEachLive((FF => {
          AF += `- [${FF}]: ADD (${JSON.stringify(IF.getValue(Number(FF),!0))})\n`
        })) : IF.forEach(((FF, cF) => {
          FF < 0 || !cF || (AF += `- [${FF}]: ${sF[cF]} (${JSON.stringify(IF.getValue(Number(FF),!1))})\n`)
        })), AF
      }
    }
    AF(CK);
    const xK = {
      value: 0,
      enumerable: !1,
      writable: !0
    };
    class aK {
      types;
      nextUniqueId = 0;
      changeTrees = {};
      get refCount() {
        const FF = {};
        for (const cF in this.changeTrees) FF[cF] = this.changeTrees[cF].refCount;
        return FF
      }
      changes = {
        next: void 0,
        tail: void 0,
        nextPosition: 0
      };
      unreliableChanges = {
        next: void 0,
        tail: void 0,
        nextPosition: 0
      };
      pendingFilterRefresh = [];
      enqueueFilterRefresh(FF) {
        this.types.hasFilters && (FF.flags & LI || (FF.flags |= LI, this.pendingFilterRefresh.push(FF)))
      }
      _nodePool = [];
      _nextViewId = 0;
      _freeViewIds = [];
      acquireViewId() {
        return this._freeViewIds.length > 0 ? this._freeViewIds.pop() : this._nextViewId++
      }
      releaseViewId(FF) {
        this._freeViewIds.push(FF)
      }
      activeViews = new Map;
      streamTrees = new Set;
      registerView(FF) {
        this.activeViews.set(FF.id, new WeakRef(FF))
      }
      unregisterView(FF) {
        this.activeViews.delete(FF.id);
        const cF = FF.id;
        for (const IF of this.streamTrees) IF._dropView(cF)
      }
      forEachActiveView(FF) {
        for (const [cF, IF] of this.activeViews) {
          const KF = IF.deref();
          if (void 0 !== KF) FF(KF);
          else {
            this.activeViews.delete(cF);
            for (const FF of this.streamTrees) FF._dropView(cF)
          }
        }
      }
      registerStream(FF) {
        this.streamTrees.add(FF)
      }
      unregisterStream(FF) {
        this.streamTrees.delete(FF)
      }
      constructor(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this.types = FF, this.nextUniqueId = cF
      }
      add(FF) {
        const cF = FF.ref;
        void 0 === cF[iF] && (xK.value = this.nextUniqueId++, Object.defineProperty(cF, iF, xK));
        const IF = cF[iF],
          KF = void 0 === this.changeTrees[IF];
        KF && (this.changeTrees[IF] = FF), FF.needsRestage && (FF.needsRestage = !1, FF.forEachLiveWithCtx(FF, II));
        const sF = KF ? 0 : FF.refCount;
        return FF.refCount = sF + 1, sF > 0 && this.enqueueFilterRefresh(FF), KF
      }
      remove(FF) {
        const cF = FF.refCount - 1;
        if (cF <= 0) {
          if (FF.root = void 0, delete this.changeTrees[FF.ref[iF]], FF.isStreamCollection) {
            const cF = FF.ref;
            cF._unregister?.(), this.unregisterStream(cF)
          }
          this.removeFromQueue(FF), this.removeFromUnreliableQueue(FF), FF.refCount = 0, FF.needsRestage = !0, FF.forEachChild(((cF, IF) => {
            cF.removeParent(FF.ref) && (void 0 === cF.parentRef || cF.refCount > 0 ? this.remove(cF) : this.moveNextToParent(cF))
          }))
        } else FF.refCount = cF, this.enqueueFilterRefresh(FF), this.recursivelyMoveNextToParent(FF);
        return cF
      }
      recursivelyMoveNextToParent(FF) {
        this.moveNextToParent(FF), FF.forEachChild(((FF, cF) => this.recursivelyMoveNextToParent(FF)))
      }
      moveNextToParent(FF) {
        FF.changesNode && this._moveNextToParentInList(this.changes, FF, FF.changesNode, "changesNode"), FF.unreliableChangesNode && this._moveNextToParentInList(this.unreliableChanges, FF, FF.unreliableChangesNode, "unreliableChangesNode")
      }
      _moveNextToParentInList(FF, cF, IF, KF) {
        const sF = cF.parent;
        if (!sF || !sF[zF]) return;
        const AF = sF[zF][KF];
        AF && AF !== IF && (IF.position > AF.position || (IF.prev ? IF.prev.next = IF.next : FF.next = IF.next, IF.next ? IF.next.prev = IF.prev : FF.tail = IF.prev, IF.prev = FF.tail, IF.next = void 0, FF.tail.next = IF, FF.tail = IF, IF.position = FF.nextPosition++))
      }
      enqueueChangeTree(FF) {
        (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : FF.changesNode) || (FF.changesNode = this._appendToList(this.changes, FF))
      }
      enqueueUnreliable(FF) {
        (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : FF.unreliableChangesNode) || (FF.unreliableChangesNode = this._appendToList(this.unreliableChanges, FF))
      }
      _appendToList(FF, cF) {
        const IF = this._nodePool;
        let KF;
        return IF.length > 0 ? (KF = IF.pop(), KF.changeTree = cF, KF.next = void 0, KF.prev = void 0) : KF = {
          changeTree: cF,
          next: void 0,
          prev: void 0,
          position: 0
        }, FF.next ? (KF.prev = FF.tail, FF.tail.next = KF, FF.tail = KF) : (FF.nextPosition = 0, FF.next = KF, FF.tail = KF), KF.position = FF.nextPosition++, KF
      }
      releaseNode(FF) {
        FF.changeTree = void 0, FF.prev = void 0, FF.next = void 0, this._nodePool.push(FF)
      }
      removeFromQueue(FF) {
        return this._removeNode(this.changes, FF, FF.changesNode, "changesNode")
      }
      removeFromUnreliableQueue(FF) {
        return this._removeNode(this.unreliableChanges, FF, FF.unreliableChangesNode, "unreliableChangesNode")
      }
      _removeNode(FF, cF, IF, KF) {
        return !(!IF || IF.changeTree !== cF) && (IF.prev ? IF.prev.next = IF.next : FF.next = IF.next, IF.next ? IF.next.prev = IF.prev : FF.tail = IF.prev, cF[KF] = void 0, this.releaseNode(IF), !0)
      }
    }

    function qK(FF, cF) {
      if (-1 === cF || cF >= FF.length) return !1;
      const IF = FF.length - 1;
      for (let KF = cF; KF < IF; KF++) FF[KF] = FF[KF + 1];
      return FF.length = IF, !0
    }

    function PK(FF, cF, IF) {
      const KF = ~IF,
        sF = FF.changeTrees;
      for (const AF in sF) {
        const FF = sF[AF],
          IF = FF.visibleViews;
        void 0 !== IF && cF < IF.length && (IF[cF] &= KF);
        const uF = FF.subscribedViews;
        void 0 !== uF && cF < uF.length && (uF[cF] &= KF);
        const iF = FF.tagViews;
        void 0 !== iF && iF.forEach((FF => {
          cF < FF.length && (FF[cF] &= KF)
        }))
      }
    }
    const TK = new FinalizationRegistry((FF => {
      let {
        root: cF,
        id: IF,
        slot: KF,
        bit: sF
      } = FF;
      PK(cF, KF, sF), cF.activeViews.delete(IF);
      for (const AF of cF.streamTrees) AF._dropView(IF);
      cF.releaseViewId(IF)
    }));

    function dK(FF) {
      if (void 0 === FF) return "undefined";
      if (null === FF) return "null";
      const cF = typeof FF;
      return "string" === cF ? JSON.stringify(FF.length > 30 ? `${FF.slice(0,30)}\u2026` : FF) : "object" !== cF && "function" !== cF ? `${cF} ${String(FF)}` : Array.isArray(FF) ? `Array(${FF.length})` : FF.constructor?.name ?? "Object"
    }
    class XK {
      iterable;
      items;
      id = -1;
      _root;
      _slot = 0;
      _bit = 0;
      changes = new Map;
      constructor() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this.iterable = FF, FF && (this.items = [])
      }
      _bindRoot(FF) {
        void 0 === this._root && (this._root = FF, this.id = FF.acquireViewId(), this._slot = this.id >> 5, this._bit = 1 << (31 & this.id), FF.registerView(this), TK.register(this, {
          root: FF,
          id: this.id,
          slot: this._slot,
          bit: this._bit
        }, this))
      }
      dispose() {
        void 0 !== this._root && (this._root.unregisterView(this), PK(this._root, this._slot, this._bit), this._root.releaseViewId(this.id), TK.unregister(this), this._root = void 0, this.id = -1)
      }
      isVisible(FF) {
        const cF = FF.visibleViews,
          IF = this._slot;
        return void 0 !== cF && IF < cF.length && 0 !== (cF[IF] & this._bit)
      }
      markVisible(FF) {
        const cF = this._slot;
        let IF = FF.visibleViews;
        for (void 0 === IF && (IF = FF.visibleViews = []); IF.length <= cF;) IF.push(0);
        IF[cF] |= this._bit
      }
      unmarkVisible(FF) {
        const cF = FF.visibleViews;
        if (void 0 === cF) return;
        const IF = this._slot;
        IF < cF.length && (cF[IF] &= ~this._bit)
      }
      isSubscribed(FF) {
        const cF = FF.subscribedViews,
          IF = this._slot;
        return void 0 !== cF && IF < cF.length && 0 !== (cF[IF] & this._bit)
      }
      _setSubscribed(FF) {
        const cF = this._slot;
        let IF = FF.subscribedViews;
        for (void 0 === IF && (IF = FF.subscribedViews = []); IF.length <= cF;) IF.push(0);
        IF[cF] |= this._bit
      }
      _clearSubscribed(FF) {
        const cF = FF.subscribedViews;
        if (void 0 === cF) return;
        const IF = this._slot;
        IF < cF.length && (cF[IF] &= ~this._bit)
      }
      hasTagOnTree(FF, cF) {
        const IF = FF.tagViews;
        if (void 0 === IF) return !1;
        const KF = this._slot,
          sF = this._bit;
        for (let AF = cF; 0 !== AF; AF &= AF - 1) {
          const FF = IF.get(AF & -AF);
          if (void 0 !== FF && KF < FF.length && 0 !== (FF[KF] & sF)) return !0
        }
        return !1
      }
      addTag(FF, cF) {
        if (cF === YK) return;
        let IF = FF.tagViews;
        void 0 === IF && (IF = FF.tagViews = new Map);
        const KF = this._slot,
          sF = this._bit;
        for (let AF = cF; AF > 0; AF &= AF - 1) {
          const FF = AF & -AF;
          let cF = IF.get(FF);
          for (void 0 === cF && (cF = [], IF.set(FF, cF)); cF.length <= KF;) cF.push(0);
          cF[KF] |= sF
        }
      }
      removeTag(FF, cF) {
        if (cF === YK) return;
        const IF = FF.tagViews;
        if (void 0 === IF) return;
        const KF = this._slot,
          sF = ~this._bit;
        for (let AF = cF; AF > 0; AF &= AF - 1) {
          const FF = IF.get(AF & -AF);
          void 0 !== FF && KF < FF.length && (FF[KF] &= sF)
        }
      }
      removeAllTagsOnTree(FF) {
        const cF = FF.tagViews;
        if (void 0 === cF) return;
        const IF = this._slot,
          KF = ~this._bit;
        cF.forEach((FF => {
          IF < FF.length && (FF[IF] &= KF)
        }))
      }
      add(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : YK,
          IF = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        return this._add(FF, cF, IF, !1)
      }
      _addImmediate(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : YK;
        this._add(FF, cF, !0, !0)
      }
      _add(FF, cF, IF, KF) {
        const AF = FF?.[zF];
        if (!AF) return console.warn(`StateView#add(): expected a Schema instance or collection, received ${dK(FF)}`), !1;
        const uF = AF.parent;
        if (!uF && 0 !== FF[iF]) throw new Error(`Cannot add a detached instance to the StateView. Make sure to assign the "${AF.ref.constructor.name}" instance to the state before calling view.add()`);
        void 0 === this._root && void 0 !== AF.root && this._bindRoot(AF.root);
        const bF = uF?.[zF];
        if (!KF && bF?.isStreamCollection) return qc(uF, this.id, AF.parentIndex), !0;
        const oF = FF.constructor[Symbol.metadata],
          rF = this.isVisible(AF);
        if (!this.iterable || !IF || rF && -1 !== this.items.indexOf(FF) || this.items.push(FF), this.markVisible(AF), IF && uF && this.addParentOf(AF, cF), !KF && AF.isStreamCollection) return !0;
        if (cF === YK && AF.isNew) return this._markSubtreeVisible(AF, cF), !1;
        let GF = this.changes.get(FF[iF]);
        void 0 === GF && (GF = new Map, this.changes.set(FF[iF], GF));
        let kF = !1;
        const QF = AF.encDescriptor.tags;
        if (AF.forEachChild(((FF, IF) => {
            const KF = QF[IF];
            if (void 0 !== KF) {
              if (!(KF === YK || cF !== YK && 0 !== (KF & cF))) return
            }
            this.add(FF.ref, cF, !1) && (kF = !0)
          })), cF !== YK) {
          this.addTag(AF, cF);
          const FF = oF?.[xF];
          if (void 0 !== FF)
            for (let IF = cF; IF > 0; IF &= IF - 1) FF[IF & -IF]?.forEach((FF => {
              AF.getChange(FF) !== sF.DELETE && GF.set(FF, sF.ADD)
            }))
        }
        if ((cF === YK || !rF) && (!AF.isNew || kF))
          if (AF.isArray && "string" !== typeof AF.refTarget[BF]) AF.refTarget.items.length > 0 && (GF.set(-1, sF.ADD), kF = !0);
          else {
            const FF = AF.encDescriptor.tags;
            AF.forEachLive((IF => {
              const KF = FF[IF];
              (void 0 === KF || KF === YK || cF !== YK && 0 !== (KF & cF)) && (GF.set(IF, sF.ADD), kF = !0)
            }))
          } return kF
      }
      _markSubtreeVisible(FF, cF) {
        const IF = FF.encDescriptor.tags;
        FF.forEachChild(((FF, KF) => {
          const sF = IF[KF];
          if (void 0 !== sF) {
            if (!(sF === YK || cF !== YK && 0 !== (sF & cF))) return
          }
          FF.isNew ? (this.markVisible(FF), this._markSubtreeVisible(FF, cF)) : this._add(FF.ref, cF, !1, !1)
        }))
      }
      addParentOf(FF, cF) {
        const IF = FF.parent[zF],
          KF = FF.parentIndex;
        this.isVisible(IF) || this.markVisible(IF);
        const AF = IF.parent?.[zF];
        if (AF && this.addParentOf(IF, cF), IF.hasFilteredFields && IF.getChange(KF) !== sF.DELETE) {
          let AF = this.changes.get(IF.ref[iF]);
          void 0 === AF && (AF = new Map, this.changes.set(IF.ref[iF], AF));
          const uF = IF.encDescriptor.tags[KF];
          void 0 !== uF && uF !== YK && 0 !== (uF & cF) && this.addTag(IF, cF), AF.set(IF.isArray ? FF : KF, sF.ADD)
        }
      }
      _touchAncestorsOf(FF) {
        let cF = FF.parent?.[zF];
        if (void 0 === cF) return;
        const IF = [];
        for (; void 0 !== cF;) {
          if (cF.hasFilteredFields) {
            const FF = cF.ref[iF];
            if (this.changes.has(FF)) break;
            IF.push(cF)
          }
          cF = cF.parent?.[zF]
        }
        for (let KF = IF.length - 1; KF >= 0; KF--) this.changes.set(IF[KF].ref[iF], new Map)
      }
      remove(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : YK,
          IF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const KF = FF?.[zF];
        if (!KF) return console.warn(`StateView#remove(): expected a Schema instance or collection, received ${dK(FF)}`), this;
        const AF = KF.parent?.[zF];
        if (AF?.isStreamCollection) return this.unmarkVisible(KF), this.iterable && !IF && qK(this.items, this.items.indexOf(FF)),
          function(FF, cF, IF, KF, AF) {
            const uF = FF._stream;
            if (void 0 === uF) return !1;
            const iF = uF.pendingByView.get(cF);
            if (iF?.has(KF)) return iF.delete(KF), !1;
            const bF = uF.sentByView.get(cF);
            if (bF?.has(KF)) {
              bF.delete(KF);
              let FF = AF.get(IF);
              return void 0 === FF && (FF = new Map, AF.set(IF, FF)), FF.set(KF, sF.DELETE), !0
            }
          }(KF.parent, this.id, KF.parent[iF], KF.parentIndex, this.changes), this._recursiveDeleteVisibleChangeTree(KF), this;
        if (KF.isStreamCollection) {
          this.unmarkVisible(KF), this.iterable && !IF && qK(this.items, this.items.indexOf(FF));
          const cF = KF.ref,
            AF = cF._stream;
          if (void 0 !== AF) {
            AF.pendingByView.get(this.id)?.clear();
            const FF = AF.sentByView.get(this.id);
            if (void 0 !== FF && FF.size > 0) {
              const IF = cF[iF];
              let KF = this.changes.get(IF);
              void 0 === KF && (KF = new Map, this.changes.set(IF, KF));
              for (const cF of FF) KF.set(cF, sF.DELETE);
              FF.clear()
            }
          }
          return this
        }
        this.unmarkVisible(KF), this.iterable && !IF && qK(this.items, this.items.indexOf(FF));
        const uF = KF.ref,
          bF = uF.constructor[Symbol.metadata],
          oF = uF[iF];
        this._touchAncestorsOf(KF);
        let rF = this.changes.get(oF);
        if (void 0 === rF && (rF = new Map, this.changes.set(oF, rF)), cF === YK) {
          const FF = KF.parent;
          if (FF && !Nc.isValidInstance(FF) && KF.isFiltered) {
            const cF = AF.isArray ? KF : KF.parentIndex,
              IF = FF[iF];
            let uF = this.changes.get(IF);
            void 0 === uF ? (uF = new Map, this.changes.set(IF, uF)) : uF.get(cF) === sF.ADD && this._dropPendingEntries(KF), uF.set(cF, sF.DELETE), this._recursiveDeleteVisibleChangeTree(KF)
          } else bF?.[CF]?.forEach((FF => this._removeViewField(KF, rF, FF)))
        } else {
          const FF = bF?.[xF];
          if (void 0 !== FF)
            for (let IF = cF; IF > 0; IF &= IF - 1) FF[IF & -IF]?.forEach((FF => this._removeViewField(KF, rF, FF)))
        }
        return void 0 === cF ? this.removeAllTagsOnTree(KF) : this.removeTag(KF, cF), this
      }
      has(FF) {
        return this.isVisible(FF[zF])
      }
      hasTag(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : YK;
        return this.hasTagOnTree(FF[zF], cF)
      }
      subscribe(FF, cF) {
        const IF = FF?.[zF];
        if (!IF) return console.warn(`StateView#subscribe(): expected a Schema collection, received ${dK(FF)}`), this;
        if (void 0 === this._root && void 0 !== IF.root && this._bindRoot(IF.root), void 0 !== cF)
          if (IF.isStreamCollection) {
            const IF = Dc(FF);
            null === cF ? IF.priorityByView?.delete(this.id) : (IF.priorityByView ??= new Map).set(this.id, cF)
          } else {
            const cF = FF?.constructor?.name ?? "collection",
              KF = IF.parent;
            if (void 0 === KF) console.warn(`StateView#subscribe(): \`priority\` ignored \u2014 this ${cF} is not attached to a state yet, so it cannot be identified as a stream. Subscribe after assigning it to the state.`);
            else {
              const FF = KF?.constructor?.[Symbol.metadata]?.[IF.parentIndex]?.name,
                sF = FF ? `${KF.constructor.name}#${FF}` : cF;
              console.warn(`StateView#subscribe(): \`priority\` ignored \u2014 ${sF} is a ${cF}, not a streaming collection. Declare the field with .stream() (e.g. t.map(X).stream()) or use t.stream(X) to enable priority batching.`)
            }
          } if (this.isSubscribed(IF)) return this;
        const KF = void 0 !== IF.parent && !this.isVisible(IF);
        if (KF ? (this.addParentOf(IF, YK), this._add(FF, YK, !1, !1)) : this.markVisible(IF), this._setSubscribed(IF), IF.isStreamCollection) {
          const cF = FF;
          IF.forEachChild(((FF, IF) => {
            qc(cF, this.id, IF)
          }))
        } else KF || IF.forEachChild((FF => {
          this.markVisible(FF)
        }));
        return this
      }
      unsubscribe(FF) {
        const cF = FF?.[zF];
        if (!cF) return console.warn(`StateView#unsubscribe(): expected a Schema collection, received ${dK(FF)}`), this;
        if (!this.isSubscribed(cF)) return this;
        this._clearSubscribed(cF);
        const IF = cF.ref[iF];
        if (cF.isStreamCollection) {
          const cF = FF._stream;
          if (void 0 !== cF) {
            cF.pendingByView.get(this.id)?.clear();
            const FF = cF.sentByView.get(this.id);
            if (void 0 !== FF && FF.size > 0) {
              let cF = this.changes.get(IF);
              void 0 === cF && (cF = new Map, this.changes.set(IF, cF));
              for (const IF of FF) cF.set(IF, sF.DELETE);
              FF.clear()
            }
          }
        } else {
          const FF = cF.isArray;
          let KF = this.changes.get(IF);
          cF.forEachChild(((cF, AF) => {
            void 0 === KF && (KF = new Map, this.changes.set(IF, KF)), KF.set(FF ? cF : AF, sF.DELETE), this.unmarkVisible(cF)
          }))
        }
        return this.unmarkVisible(cF), this
      }
      clear() {
        if (!this.iterable) throw new Error("StateView#clear() is only available for iterable StateView's. Use StateView(iterable: true) constructor.");
        for (let FF = 0, cF = this.items.length; FF < cF; FF++) this.remove(this.items[FF], YK, !0);
        this.items.length = 0
      }
      isChangeTreeVisible(FF) {
        let cF = this.isVisible(FF);
        if (!cF && FF.isVisibilitySharedWithParent)
          if (this.isVisible(FF.parent[zF])) this.markVisible(FF), cF = !0;
          else
            for (let IF = FF.extraParents; void 0 !== IF; IF = IF.next) {
              const KF = IF.ref[zF];
              if (KF.isFiltered && this.isVisible(KF)) {
                this.markVisible(FF), cF = !0;
                break
              }
            }
        return cF
      }
      _recursiveDeleteVisibleChangeTree(FF) {
        FF.forEachChild((FF => {
          this.unmarkVisible(FF), this._recursiveDeleteVisibleChangeTree(FF)
        }))
      }
      _dropPendingEntries(FF) {
        this.changes.delete(FF.ref[iF]), FF.forEachChild((FF => this._dropPendingEntries(FF)))
      }
      _removeViewField(FF, cF, IF) {
        const KF = cF.get(IF) === sF.ADD;
        cF.set(IF, sF.DELETE);
        const AF = FF.ref[FF.encDescriptor.names[IF]],
          uF = AF?.[zF];
        uF && (this.unmarkVisible(uF), this._recursiveDeleteVisibleChangeTree(uF), KF && this._dropPendingEntries(uF))
      }
    }

    function yK(FF) {
      FF.structSwitchEmitted || (FF.shouldEmitSwitch && (FF.buffer[FF.it.offset++] = 255, cc.number(FF.buffer, FF.ref[iF], FF.it)), FF.structSwitchEmitted = !0)
    }

    function lK(FF, cF) {
      UK(FF, cF, sF.ADD)
    }

    function HK(FF, cF) {
      if (cF._fullSyncGen === FF.gen) return;
      cF._fullSyncGen = FF.gen;
      if (!FF.hasView || FF.view.isChangeTreeVisible(cF)) {
        const IF = cF.encDescriptor;
        FF.changeTree = cF, FF.ref = cF.ref, FF.encoder = IF.encoder, FF.filter = IF.filter, FF.metadata = IF.metadata, FF.treeIsFiltered = cF.isFiltered, FF.isSchema = IF.isSchema, FF.filterBitmask = IF.filterBitmask, FF.tags = IF.tags, FF.structSwitchEmitted = !1, FF.shouldEmitSwitch = FF.hasView || FF.it.offset > FF.initialOffset || cF !== FF.rootChangeTree, cF.isArray && cF.collDirty.size > 0 && (cF.flags |= 512), sI(cF, FF, lK)
      }
      JI(cF, FF, OK)
    }

    function OK(FF, cF, IF) {
      HK(FF, cF)
    }

    function UK(FF, cF, IF) {
      if (cF < 0) {
        if (FF.treeIsFiltered !== FF.emitFiltered) return;
        return yK(FF), void(FF.buffer[FF.it.offset++] = 255 & Math.abs(cF))
      }
      if ((FF.isSchema ? FF.treeIsFiltered || (cF < 32 ? 0 !== (FF.filterBitmask & 1 << cF) : void 0 !== FF.tags[cF]) : FF.treeIsFiltered) !== FF.emitFiltered) return;
      const KF = FF.isEncodeAll ? sF.ADD : IF;
      void 0 !== KF && (void 0 === FF.filter || FF.filter(FF.ref, cF, FF.view)) && (yK(FF), FF.encoder(FF.self, FF.buffer, FF.changeTree, cF, KF, FF.it, FF.isEncodeAll, FF.hasView, FF.metadata))
    }

    function hK(FF, cF) {
      const IF = new Uint8Array(FF.length + cF.length);
      return IF.set(FF, 0), IF.set(cF, FF.length), IF
    }
    class mK {
      static BUFFER_SIZE = 16384;
      sharedBuffer = new Uint8Array(mK.BUFFER_SIZE);
      context;
      state;
      root;
      constructor(FF, cF) {
        this.context = Oc.cache(FF.constructor), this.root = cF ?? new aK(this.context), this.setState(FF)
      }
      setState(FF) {
        this.state = FF, this.state[zF].setRoot(this.root)
      }
      _encodeCtx = {
        self: void 0,
        buffer: void 0,
        it: void 0,
        changeTree: void 0,
        ref: void 0,
        encoder: void 0,
        filter: void 0,
        metadata: void 0,
        view: void 0,
        isEncodeAll: !1,
        hasView: !1,
        treeIsFiltered: !1,
        isSchema: !1,
        emitFiltered: !1,
        filterBitmask: 0,
        tags: void 0,
        structSwitchEmitted: !1,
        isRootTree: !1,
        shouldEmitSwitch: !1,
        gen: 0,
        initialOffset: 0,
        rootChangeTree: void 0
      };
      _fullSyncGen = 0;
      encode() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          cF = arguments.length > 1 ? arguments[1] : void 0,
          IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.sharedBuffer,
          KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : FF.offset;
        return this._encodeChannel(FF, cF, IF, KF, !1)
      }
      encodeUnreliable() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          cF = arguments.length > 1 ? arguments[1] : void 0,
          IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.sharedBuffer,
          KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : FF.offset;
        return this._encodeChannel(FF, cF, IF, KF, !0)
      }
      _encodeChannel(FF, cF, IF, KF, sF) {
        this.root.pendingFilterRefresh.length > 0 && uI(this.root);
        const AF = void 0 !== cF,
          uF = this.state[zF],
          iF = this._encodeCtx;
        iF.self = this, iF.buffer = IF, iF.it = FF, iF.view = cF, iF.isEncodeAll = !1, iF.hasView = AF, iF.emitFiltered = AF;
        let bF = sF ? this.root.unreliableChanges : this.root.changes;
        for (; bF = bF.next;) {
          const IF = bF.changeTree;
          if (AF && !cF.isChangeTreeVisible(IF)) continue;
          const oF = sF ? IF.unreliableRecorder : IF;
          if (!oF || !oF.has()) continue;
          const rF = IF.encDescriptor;
          iF.changeTree = IF, iF.ref = IF.ref, iF.encoder = rF.encoder, iF.filter = rF.filter, iF.metadata = rF.metadata, iF.treeIsFiltered = IF.isFiltered, iF.isSchema = rF.isSchema, iF.filterBitmask = rF.filterBitmask, iF.tags = rF.tags, iF.structSwitchEmitted = !1, iF.isRootTree = IF === uF, iF.shouldEmitSwitch = AF || FF.offset > KF || !iF.isRootTree, oF.forEachWithCtx(iF, UK)
        }
        return sF || AF || !this._isStreamBroadcastMode || this._emitStreamBroadcast(IF, FF), FF.offset > IF.byteLength ? (IF = this._resizeBuffer(IF, FF.offset), FF.offset = KF, this._encodeChannel(FF, cF, IF, KF, sF)) : IF.subarray(0, FF.offset)
      }
      encodeFullSync(FF, cF, IF, KF) {
        let sF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : FF.offset;
        this.root.pendingFilterRefresh.length > 0 && uI(this.root);
        const AF = void 0 !== KF,
          uF = this.state[zF],
          iF = this._encodeCtx;
        return iF.self = this, iF.buffer = cF, iF.it = FF, iF.view = KF, iF.isEncodeAll = !0, iF.hasView = AF, iF.emitFiltered = IF, iF.gen = ++this._fullSyncGen, iF.initialOffset = sF, iF.rootChangeTree = uF, HK(iF, uF), FF.offset > cF.byteLength ? (cF = this._resizeBuffer(cF, FF.offset), FF.offset = sF, this.encodeFullSync(FF, cF, IF, KF, sF)) : cF.subarray(0, FF.offset)
      }
      _resizeBuffer(FF, cF) {
        const IF = Math.ceil(cF / mK.BUFFER_SIZE) * mK.BUFFER_SIZE,
          KF = new Uint8Array(IF);
        return KF.set(FF), FF === this.sharedBuffer && (this.sharedBuffer = KF), KF
      }
      encodeAll() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.sharedBuffer;
        return this.encodeFullSync(FF, cF, !1)
      }
      encodeAllView(FF, cF, IF) {
        let KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer;
        const sF = IF.offset;
        return KF = this.encodeFullSync(IF, KF, !0, FF, sF), hK(KF.subarray(0, cF), KF.subarray(sF, IF.offset))
      }
      ensureCapacity(FF, cF) {
        if (cF + mK.BUFFER_SIZE <= FF.byteLength) return FF;
        const IF = Math.ceil((cF + mK.BUFFER_SIZE) / mK.BUFFER_SIZE) * mK.BUFFER_SIZE,
          KF = new Uint8Array(IF);
        return KF.set(FF.subarray(0, cF)), FF === this.sharedBuffer && (this.sharedBuffer = KF), KF
      }
      encodeView(FF, cF, IF) {
        let KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer,
          AF = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        const uF = IF.offset;
        this._emitStreamPriority(FF);
        for (const bF of FF.changes.keys()) {
          const cF = FF.changes.get(bF),
            AF = this.root.changeTrees[bF];
          if (void 0 === AF) {
            FF.changes.delete(bF);
            continue
          }
          if (0 === cF.size) continue;
          const uF = AF.encDescriptor,
            oF = uF.encoder,
            rF = uF.metadata,
            GF = AF.ref,
            QF = AF.refTarget;
          KF = this.ensureCapacity(KF, IF.offset), KF[IF.offset++] = 255, cc.number(KF, GF[iF], IF);
          for (const [bF, YF] of cF) {
            let cF;
            if (-1 === bF) {
              const FF = QF.tmpItems,
                cF = QF.deletedIndexes;
              for (let uF = 0; uF < FF.length; uF++) void 0 !== FF[uF] && !0 !== cF[uF] && oF(this, KF, AF, uF, sF.ADD, IF, !1, !0, rF);
              continue
            }
            if ("number" === typeof bF) cF = bF;
            else {
              const IF = bF.indexInParent(GF);
              if (void 0 === IF) continue;
              if (cF = IF, YF === sF.ADD && AF.getChange(cF) === sF.DELETE) {
                FF.changes.delete(bF.ref[iF]);
                continue
              }
            }
            oF(this, KF, AF, cF, void 0 !== QF[kF](cF) && YF || sF.DELETE, IF, !1, !0, rF)
          }
        }
        return FF.changes.clear(), KF = this.encode(IF, FF, KF), AF ? hK(KF.subarray(0, cF), KF.subarray(uF, IF.offset)) : KF.subarray(uF, IF.offset)
      }
      encodeUnreliableView(FF, cF, IF) {
        let KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer;
        const sF = IF.offset;
        return KF = this.encodeUnreliable(IF, FF, KF, sF), hK(KF.subarray(0, cF), KF.subarray(sF, IF.offset))
      }
      _emitStreamBroadcast(FF, cF) {
        const IF = this.root.streamTrees;
        for (const KF of IF) {
          const IF = KF,
            AF = IF[zF],
            uF = IF[iF];
          if (void 0 === uF) continue;
          const bF = IF._stream,
            oF = bF.broadcastDeletes,
            rF = bF.broadcastPending,
            GF = bF.sentBroadcast,
            QF = oF.size > 0,
            YF = rF.size > 0,
            BF = AF.encDescriptor,
            JF = BF.encoder,
            SF = BF.metadata;
          if (QF || YF) {
            if (FF[cF.offset++] = 255, cc.number(FF, uF, cF), QF) {
              for (const IF of oF) JF(this, FF, AF, IF, sF.DELETE, cF, !1, !1, SF);
              oF.clear()
            }
            const KF = bF.maxPerTick,
              YF = [];
            let BF = 0;
            const VF = [];
            for (const uF of rF) {
              if (BF >= KF) break;
              const iF = IF[kF](uF);
              void 0 !== iF ? (JF(this, FF, AF, uF, sF.ADD, cF, !1, !1, SF), GF.add(uF), YF.push(iF), VF.push(uF), BF++) : VF.push(uF)
            }
            for (const FF of VF) rF.delete(FF);
            for (const IF of YF) {
              const KF = IF[zF];
              if (void 0 === KF) continue;
              const AF = IF[iF];
              if (void 0 === AF) continue;
              FF[cF.offset++] = 255, cc.number(FF, AF, cF);
              const uF = KF.encDescriptor,
                bF = uF.encoder,
                oF = uF.metadata;
              KF.forEachLive((IF => {
                Nc.hasUnreliableAtIndex(oF, IF) || bF(this, FF, KF, IF, sF.ADD, cF, !1, !1, oF)
              }))
            }
          }
          for (const KF of GF) {
            const sF = IF[kF](KF);
            if (void 0 === sF) continue;
            const AF = sF[zF];
            if (void 0 === AF || !AF.has()) continue;
            const uF = sF[iF];
            if (void 0 === uF) continue;
            FF[cF.offset++] = 255, cc.number(FF, uF, cF);
            const bF = AF.encDescriptor,
              oF = bF.encoder,
              rF = bF.metadata;
            AF.forEach(((IF, KF) => {
              IF < 0 || Nc.hasUnreliableAtIndex(rF, IF) || oF(this, FF, AF, IF, KF, cF, !1, !1, rF)
            }))
          }
        }
      }
      _emitStreamPriority(FF) {
        const cF = this.root.streamTrees;
        if (0 === cF.size) return;
        const IF = FF.id;
        for (const KF of cF) {
          const cF = KF,
            AF = cF._stream,
            uF = AF.pendingByView.get(IF);
          if (void 0 === uF || 0 === uF.size) continue;
          const bF = AF.priorityByView?.get(IF),
            oF = void 0 !== bF,
            rF = AF.priority,
            GF = AF.maxPerTick,
            QF = [],
            YF = [];
          if (oF || void 0 !== rF) {
            const IF = [],
              KF = [];
            let sF = 0;
            for (const AF of uF) {
              const uF = cF[kF](AF);
              if (void 0 === uF) {
                YF.push(AF);
                continue
              }
              const iF = oF ? bF(uF) : rF(FF, uF);
              if (sF < GF) {
                let FF = sF++;
                for (; FF > 0 && KF[FF - 1] < iF;) KF[FF] = KF[FF - 1], IF[FF] = IF[FF - 1], FF--;
                KF[FF] = iF, IF[FF] = AF
              } else if (iF > KF[GF - 1]) {
                let FF = GF - 1;
                for (; FF > 0 && KF[FF - 1] < iF;) KF[FF] = KF[FF - 1], IF[FF] = IF[FF - 1], FF--;
                KF[FF] = iF, IF[FF] = AF
              }
            }
            for (let FF = 0; FF < sF; FF++) QF.push(IF[FF])
          } else
            for (const FF of uF) {
              if (QF.length >= GF) break;
              QF.push(FF)
            }
          for (const FF of YF) uF.delete(FF);
          const BF = QF.length;
          let JF = AF.sentByView.get(IF);
          void 0 === JF && (JF = new Set, AF.sentByView.set(IF, JF));
          for (let IF = 0; IF < BF; IF++) {
            const KF = QF[IF],
              AF = cF[kF](KF);
            if (void 0 === AF) {
              uF.delete(KF);
              continue
            }
            FF._addImmediate(AF);
            const bF = AF[zF];
            if (void 0 !== bF) {
              const cF = AF[iF];
              let IF = FF.changes.get(cF);
              void 0 === IF && (IF = new Map, FF.changes.set(cF, IF));
              const KF = bF.metadata;
              bF.forEachLive((FF => {
                Nc.hasUnreliableAtIndex(KF, FF) || IF.set(FF, sF.ADD)
              }))
            }
            uF.delete(KF), JF.add(KF)
          }
        }
      }
      discardChanges() {
        const FF = this.root.changes;
        let cF = FF.next;
        const IF = this.root;
        for (; cF;) {
          const FF = cF.next;
          cF.changeTree.endEncode(), IF.releaseNode(cF), cF = FF
        }
        FF.next = void 0, FF.tail = void 0
      }
      discardUnreliableChanges() {
        const FF = this.root.unreliableChanges;
        let cF = FF.next;
        const IF = this.root;
        for (; cF;) {
          const FF = cF.next;
          cF.changeTree.endEncodeUnreliable(), IF.releaseNode(cF), cF = FF
        }
        FF.next = void 0, FF.tail = void 0
      }
      tryEncodeTypeId(FF, cF, IF, KF) {
        const sF = this.context.getTypeId(cF),
          AF = this.context.getTypeId(IF);
        void 0 !== AF ? sF !== AF && (FF[KF.offset++] = 213, cc.number(FF, AF, KF)) : console.warn(`@colyseus/schema WARNING: Class "${IF.name}" is not registered on TypeRegistry - Please either tag the class with @entity or define a @type() field.`)
      }
      get hasChanges() {
        return void 0 !== this.root.changes.next || this._hasStreamBacklog()
      }
      get _isStreamBroadcastMode() {
        return 0 === this.root.activeViews.size && this.root.streamTrees.size > 0
      }
      _hasStreamBacklog() {
        const FF = this.root;
        if (0 === FF.streamTrees.size) return !1;
        const cF = 0 === FF.activeViews.size;
        for (const IF of FF.streamTrees)
          if (cF ? ac(IF) : xc(IF, FF)) return !0;
        return !1
      }
      get hasUnreliableChanges() {
        return void 0 !== this.root.unreliableChanges.next
      }
    }
    class nK extends Error {
      constructor(FF) {
        super(FF), this.name = "DecodingWarning"
      }
    }
    const ZK = {
      value: 0,
      enumerable: !1,
      writable: !0
    };
    class jK {
      refs = new Map;
      refCount = {};
      deletedRefs = new Set;
      callbacks = {};
      nextUniqueId = 0;
      getNextUniqueId() {
        return this.nextUniqueId++
      }
      addRef(FF, cF) {
        let IF = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this.refs.set(FF, cF), void 0 === cF[iF] ? (ZK.value = FF, Object.defineProperty(cF, iF, ZK)) : cF[iF] !== FF && (cF[iF] = FF), IF && (this.refCount[FF] = (this.refCount[FF] || 0) + 1), this.deletedRefs.has(FF) && this.deletedRefs.delete(FF)
      }
      removeRef(FF) {
        const cF = this.refCount[FF];
        if (void 0 !== cF)
          if (0 !== cF)(this.refCount[FF] = cF - 1) <= 0 && this.deletedRefs.add(FF);
          else try {
            const cF = this.refs.get(FF);
            throw new nK(`trying to remove refId '${FF}' with 0 refCount (${cF.constructor.name}: ${JSON.stringify(cF)})`)
          } catch (As) {
            console.warn(As)
          } else try {
            throw new nK("trying to remove refId that doesn't exist: " + FF)
          } catch (As) {
            console.warn(As)
          }
      }
      clearRefs() {
        this.refs.clear(), this.deletedRefs.clear(), this.callbacks = {}, this.refCount = {}
      }
      garbageCollectDeletedRefs() {
        this.deletedRefs.forEach((FF => {
          if (this.refCount[FF] > 0) return;
          const cF = this.refs.get(FF),
            IF = cF.constructor[Symbol.metadata];
          if (null != IF)
            for (const KF in IF) {
              const FF = cF[IF[KF].name];
              if ("object" === typeof FF && FF) {
                const cF = FF[iF];
                void 0 === cF || this.deletedRefs.has(cF) || this.removeRef(cF)
              }
            } else "function" === typeof cF[BF] && Array.from(cF.values()).forEach((FF => {
              const cF = FF[iF];
              void 0 === cF || this.deletedRefs.has(cF) || this.removeRef(cF)
            }));
          this.refs.delete(FF), delete this.refCount[FF], delete this.callbacks[FF]
        })), this.deletedRefs.clear()
      }
      addCallback(FF, cF, IF) {
        if (void 0 === FF) {
          const FF = "number" === typeof cF ? sF[cF] : cF;
          throw new Error(`Can't addCallback on '${FF}' (refId is undefined)`)
        }
        return this.callbacks[FF] || (this.callbacks[FF] = {}), this.callbacks[FF][cF] || (this.callbacks[FF][cF] = []), this.callbacks[FF][cF].push(IF), () => this.removeCallback(FF, cF, IF)
      }
      removeCallback(FF, cF, IF) {
        const KF = this.callbacks?.[FF]?.[cF]?.indexOf(IF);
        void 0 !== KF && -1 !== KF && qK(this.callbacks[FF][cF], KF)
      }
    }
    class NK {
      context;
      state;
      root;
      currentRefId = 0;
      fn;
      resyncVisited = null;
      resyncDamaged = !1;
      constructor(FF, cF) {
        this.setState(FF), this.context = cF || new Oc(FF.constructor)
      }
      setState(FF) {
        this.state = FF, this.root = new jK, this.root.addRef(0, FF)
      }
      decode(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
            offset: 0
          },
          IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.state;
        const sF = void 0 !== this.fn ? [] : null,
          AF = this.root,
          uF = FF.byteLength;
        let iF = IF.constructor[rF];
        for (this.currentRefId = 0; cF.offset < uF;) {
          if (FF[cF.offset] == KF) {
            cF.offset++, IF[tF]?.();
            const KF = Vc.number(FF, cF),
              sF = AF.refs.get(KF);
            sF ? (IF = sF, iF = IF.constructor[rF], this.currentRefId = KF) : (console.error(`"refId" not found: ${KF}`, {
              previousRef: IF,
              previousRefId: this.currentRefId
            }), console.warn("Please report this issue to the developers."), this.skipCurrentStructure(FF, cF, uF));
            continue
          } - 1 !== iF(this, FF, cF, IF, sF) || (console.warn("@colyseus/schema: definition mismatch"), this.skipCurrentStructure(FF, cF, uF))
        }
        return IF[tF]?.(), null !== this.resyncVisited && function(FF, cF) {
          FF.resyncDamaged ? console.warn("@colyseus/schema: resync sweep skipped \u2014 parts of the payload could not be decoded. Stale entries may persist until the next resync.") : OI(FF, FF.state, new Set, cF)
        }(this, sF), null !== sF && this.fn?.(sF), AF.garbageCollectDeletedRefs(), sF
      }
      decodeResync(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
          offset: 0
        };
        this.resyncVisited = new Map, this.resyncDamaged = !1;
        try {
          return this.decode(FF, cF)
        } finally {
          this.resyncVisited = null
        }
      }
      skipCurrentStructure(FF, cF, IF) {
        null !== this.resyncVisited && (this.resyncDamaged = !0);
        const sF = {
          offset: cF.offset
        };
        for (; cF.offset < IF && (FF[cF.offset] !== KF || (sF.offset = cF.offset + 1, !this.root.refs.has(Vc.number(FF, sF))));) cF.offset++
      }
      getInstanceType(FF, cF, IF) {
        let KF;
        if (213 === FF[cF.offset]) {
          cF.offset++;
          const IF = Vc.number(FF, cF);
          KF = this.context.get(IF)
        }
        return KF || IF
      }
      createInstanceOfType(FF) {
        return FF.initializeForDecoder()
      }
      removeChildRefs(FF, cF) {
        const IF = "string" !== typeof FF[BF],
          KF = FF[iF];
        FF.forEach(((AF, uF) => {
          cF?.push({
            ref: FF,
            refId: KF,
            op: sF.DELETE,
            field: uF,
            value: void 0,
            previousValue: AF
          }), IF && this.root.removeRef(AF[iF])
        }))
      }
    }
    const wK = DK({
        min: QK.float64(),
        max: QK.float64(),
        bits: QK.uint8(),
        mode: QK.uint8()
      }, "QuantizedDescriptor"),
      EK = DK({
        name: QK.string(),
        type: QK.string(),
        referencedType: QK.number(),
        childPrimitive: QK.string(),
        quantized: QK.ref(wK).optional()
      }, "ReflectionField"),
      gK = DK({
        id: QK.number(),
        extendsId: QK.number(),
        fields: QK.array(EK)
      }, "ReflectionType"),
      WK = DK({
        types: QK.array(gK),
        rootType: QK.number()
      }, "Reflection");

    function vK(FF) {
      const cF = FF.root,
        IF = cF.callbacks,
        KF = new WeakMap;
      let AF;

      function uF(FF, IF) {
        let oF = IF.instance?.constructor[Symbol.metadata] || FF,
          rF = IF.instance && "function" === typeof IF.instance.forEach || FF && !CK.is(FF);
        if (oF && !rF) {
          const FF = function(FF, sF, uF, bF) {
            return bF && void 0 !== IF.instance[sF] && !KF.has(AF) && uF(IF.instance[sF], void 0), cF.addCallback(FF[iF], sF, uF)
          };
          return new Proxy({
            listen: function(cF, sF) {
              let uF = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
              if (IF.instance) return FF(IF.instance, cF, sF, uF);
              {
                let iF = () => {};
                return IF.onInstanceAvailable(((IF, bF) => {
                  iF = FF(IF, cF, sF, uF && bF && !KF.has(AF))
                })), () => iF()
              }
            },
            onChange: function(FF) {
              return cF.addCallback(IF.instance[iF], sF.REPLACE, FF)
            },
            bindTo: function(FF, KF) {
              return KF || (KF = Object.keys(oF).map((FF => oF[FF].name))), cF.addCallback(IF.instance[iF], sF.REPLACE, (() => {
                KF.forEach((cF => FF[cF] = IF.instance[cF]))
              }))
            }
          }, {
            get(FF, cF) {
              const KF = oF[oF[cF]];
              if (KF) {
                const FF = IF.instance?.[cF],
                  sF = KF => {
                    const sF = bF(IF.instance).listen(cF, ((FF, cF) => {
                      KF(FF, !1), sF?.()
                    }), !1);
                    void 0 !== FF?.[iF] && KF(FF, !0)
                  };
                return uF(KF.type, {
                  instance: void 0 !== FF?.[iF] && FF,
                  parentInstance: IF.instance,
                  onInstanceAvailable: sF
                })
              }
              return FF[cF]
            },
            has: (FF, cF) => void 0 !== oF[cF],
            set(FF, cF, IF) {
              throw new Error("not allowed")
            },
            deleteProperty(FF, cF) {
              throw new Error("not allowed")
            }
          })
        } {
          const FF = function(FF, IF, uF) {
              return uF && FF.forEach(((FF, cF) => IF(FF, cF))), cF.addCallback(FF[iF], sF.ADD, ((FF, cF) => {
                KF.set(IF, !0), AF = IF, IF(FF, cF), KF.delete(IF), AF = void 0
              }))
            },
            uF = function(FF, IF) {
              return cF.addCallback(FF[iF], sF.DELETE, IF)
            },
            bF = function(FF, IF) {
              return cF.addCallback(FF[iF], sF.REPLACE, IF)
            };
          return new Proxy({
            PD: function(cF) {
              let sF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
              if (IF.instance) return FF(IF.instance, cF, sF && !KF.has(AF));
              if (IF.onInstanceAvailable) {
                let uF = () => {};
                return IF.onInstanceAvailable(((IF, iF) => {
                  uF = FF(IF, cF, sF && iF && !KF.has(AF))
                })), () => uF()
              }
            },
            jU: function(FF) {
              if (IF.instance) return uF(IF.instance, FF);
              if (IF.onInstanceAvailable) {
                let cF = () => {};
                return IF.onInstanceAvailable((IF => {
                  cF = uF(IF, FF)
                })), () => cF()
              }
            },
            onChange: function(FF) {
              if (IF.instance) return bF(IF.instance, FF);
              if (IF.onInstanceAvailable) {
                let cF = () => {};
                return IF.onInstanceAvailable((IF => {
                  cF = bF(IF, FF)
                })), () => cF()
              }
            }
          }, {
            get(FF, cF) {
              if (!FF[cF]) throw new Error(`Can't access '${cF}' through callback proxy. access the instance directly.`);
              return FF[cF]
            },
            has: (FF, cF) => void 0 !== FF[cF],
            set(FF, cF, IF) {
              throw new Error("not allowed")
            },
            deleteProperty(FF, cF) {
              throw new Error("not allowed")
            }
          })
        }
      }

      function bF(FF) {
        return uF(void 0, {
          instance: FF
        })
      }
      return FF.fn = function(FF) {
        const cF = new Set;
        for (let KF = 0, AF = FF.length; KF < AF; KF++) {
          const AF = FF[KF],
            uF = AF.refId,
            bF = AF.ref,
            oF = IF[uF];
          if (oF) {
            if ((AF.op & sF.DELETE) === sF.DELETE && CK.isSchema(AF.previousValue)) {
              const FF = IF[AF.previousValue[iF]]?.[sF.DELETE];
              for (let cF = FF?.length - 1; cF >= 0; cF--) FF[cF]()
            }
            if (CK.isSchema(bF)) {
              if (!cF.has(uF)) {
                const FF = oF?.[sF.REPLACE];
                for (let cF = FF?.length - 1; cF >= 0; cF--) FF[cF]()
              }
              if (oF.hasOwnProperty(AF.field)) {
                const FF = oF[AF.field];
                for (let cF = FF?.length - 1; cF >= 0; cF--) FF[cF](AF.value, AF.previousValue)
              }
            } else {
              if ((AF.op & sF.DELETE) === sF.DELETE) {
                if (void 0 !== AF.previousValue) {
                  const FF = oF[sF.DELETE];
                  for (let cF = FF?.length - 1; cF >= 0; cF--) FF[cF](AF.previousValue, AF.dynamicIndex ?? AF.field)
                }
                if ((AF.op & sF.ADD) === sF.ADD) {
                  const FF = oF[sF.ADD];
                  for (let cF = FF?.length - 1; cF >= 0; cF--) FF[cF](AF.value, AF.dynamicIndex ?? AF.field)
                }
              } else if ((AF.op & sF.ADD) === sF.ADD && AF.previousValue !== AF.value) {
                const FF = oF[sF.ADD];
                for (let cF = FF?.length - 1; cF >= 0; cF--) FF[cF](AF.value, AF.dynamicIndex ?? AF.field)
              }
              if (AF.value !== AF.previousValue && (void 0 !== AF.value || void 0 !== AF.previousValue)) {
                const FF = oF[sF.REPLACE];
                for (let cF = FF?.length - 1; cF >= 0; cF--) FF[cF](AF.value, AF.dynamicIndex ?? AF.field)
              }
            }
            cF.add(uF)
          }
        }
      }, bF
    }

    function Fs(FF, cF) {
      FF.fn = cF
    }
    WK.encode = function(FF) {
      let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
        offset: 0
      };
      const IF = FF.context,
        KF = new WK,
        sF = new mK(KF),
        AF = IF.schemas.get(FF.state.constructor);
      AF > 0 && (KF.rootType = AF);
      const uF = new Set,
        iF = {},
        bF = FF => {
          if (void 0 === FF.extendsId || uF.has(FF.extendsId)) {
            uF.add(FF.id), KF.types.push(FF);
            const cF = iF[FF.id];
            void 0 !== cF && (delete iF[FF.id], cF.forEach((FF => bF(FF))))
          } else void 0 === iF[FF.extendsId] && (iF[FF.extendsId] = []), iF[FF.extendsId].push(FF)
        };
      IF.schemas.forEach(((FF, cF) => {
        const KF = new gK;
        KF.id = Number(FF);
        const sF = Object.getPrototypeOf(cF);
        sF !== CK && (KF.extendsId = IF.schemas.get(sF));
        const AF = cF[Symbol.metadata];
        if (AF !== sF[Symbol.metadata]) {
          const FF = AF[DF] ?? -1;
          for (let cF = 0; cF <= FF; cF++) {
            const FF = AF[cF];
            if (void 0 === FF) continue;
            const sF = FF.name;
            if (!Object.prototype.hasOwnProperty.call(AF, sF)) continue;
            const uF = new EK;
            let iF;
            if (uF.name = sF, "string" === typeof FF.type) iF = FF.type;
            else if (Xc(FF.type)) {
              const cF = FF.type.quantized;
              iF = "quantized";
              const IF = new wK;
              IF.min = cF.min, IF.max = cF.max, IF.bits = cF.bits, IF.mode = cF.wrap ? 1 : 0, uF.quantized = IF
            } else {
              let cF;
              CK.is(FF.type) ? (iF = "ref", cF = FF.type) : (iF = Object.keys(FF.type)[0], "string" === typeof FF.type[iF] ? uF.childPrimitive = FF.type[iF] : cF = FF.type[iF]), uF.referencedType = cF ? IF.getTypeId(cF) : -1
            }
            uF.type = iF, KF.fields.push(uF)
          }
        }
        bF(KF)
      }));
      for (const oF in iF) iF[oF].forEach((FF => KF.types.push(FF)));
      return sF.encodeAll(cF).slice(0, cF.offset)
    }, WK.decode = function(FF, cF) {
      const IF = new WK;
      new NK(IF).decode(FF, cF);
      const KF = new Oc;
      IF.types.forEach((FF => {
        const cF = KF.get(FF.extendsId) ?? CK,
          IF = class extends cF {};
        Oc.register(IF), KF.add(IF, FF.id)
      }), {});
      IF.types.forEach((FF => {
        const cF = KF.get(FF.id),
          sF = Nc.initialize(cF),
          AF = [];
        let uF = FF;
        do {
          AF.push(uF), uF = IF.types.find((FF => FF.id === uF.extendsId))
        } while (uF);
        let iF = 0;
        AF.reverse().forEach((FF => {
          ((FF, cF, IF) => {
            cF.fields.forEach(((cF, sF) => {
              const AF = IF + sF;
              if (void 0 !== cF.quantized) {
                const IF = cF.quantized;
                Nc.addField(FF, AF, cF.name, {
                  quantized: dc({
                    min: IF.min,
                    max: IF.max,
                    bits: IF.bits,
                    mode: 1 === IF.mode ? "wrap" : "clamp"
                  })
                })
              } else if (void 0 !== cF.referencedType) {
                const IF = cF.type,
                  sF = KF.get(cF.referencedType) ?? cF.childPrimitive;
                "ref" === IF ? Nc.addField(FF, AF, cF.name, sF) : Nc.addField(FF, AF, cF.name, {
                  [IF]: sF
                })
              } else Nc.addField(FF, AF, cF.name, cF.type)
            }))
          })(sF, FF, iF), iF += FF.fields.length
        }))
      }));
      const sF = new(KF.get(IF.rootType || 0));
      return new NK(sF, KF)
    }, WK.makeEncodable = function(FF) {
      const cF = FF[Symbol.metadata];
      if (!cF) return FF;
      const IF = cF[DF];
      if (void 0 === IF) return FF;
      for (let KF = 0; KF <= IF; KF++) {
        const IF = cF[KF];
        IF && Nc.defineField(FF, cF, KF, IF.name, IF.type)
      }
      return Object.prototype.hasOwnProperty.call(FF, MF) && delete FF[MF], FF
    };
    class cs {
      eG;
      uniqueRefIds = new Set;
      isTriggering = !1;
      constructor(FF) {
        this.eG = FF, this.eG.fn = this.fn.bind(this)
      }
      get callbacks() {
        return this.eG.root.callbacks
      }
      get state() {
        return this.eG.state
      }
      addCallback(FF, cF, IF) {
        return this.eG.root.addCallback(FF, cF, IF)
      }
      addCallbackOrWaitCollectionAvailable(FF, cF, IF, KF) {
        let AF = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          uF = () => {};
        const bF = () => uF(),
          oF = FF[cF];
        if (oF && void 0 !== oF[iF]) return AF = AF && !1 === this.isTriggering, IF === sF.ADD && AF && oF.forEach(((FF, cF) => {
          KF(FF, cF)
        })), this.addCallback(oF[iF], IF, KF);
        {
          let sF;
          return sF = this.addCallback(FF[iF], cF, ((FF, cF) => {
            null !== FF && void 0 !== FF && (sF(), uF = this.addCallback(FF[iF], IF, KF))
          })), uF = sF, bF
        }
      }
      listen() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.listenInstance(this.state, arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], arguments.length <= 2 ? void 0 : arguments[2]) : this.listenInstance(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], arguments.length <= 2 ? void 0 : arguments[2], arguments.length <= 3 ? void 0 : arguments[3])
      }
      listenInstance(FF, cF, IF) {
        let KF = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        KF = KF && !1 === this.isTriggering;
        const sF = FF[cF];
        return KF && null !== sF && void 0 !== sF && IF(sF, void 0), this.addCallback(FF[iF], cF, IF)
      }
      onChange() {
        if (2 === arguments.length && "string" !== typeof(arguments.length <= 0 ? void 0 : arguments[0])) {
          const FF = arguments.length <= 0 ? void 0 : arguments[0],
            cF = arguments.length <= 1 ? void 0 : arguments[1];
          return this.addCallback(FF[iF], sF.REPLACE, cF)
        }
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], sF.REPLACE, arguments.length <= 1 ? void 0 : arguments[1]) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], sF.REPLACE, arguments.length <= 2 ? void 0 : arguments[2])
      }
      PD() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], sF.ADD, arguments.length <= 1 ? void 0 : arguments[1], !1 !== (arguments.length <= 2 ? void 0 : arguments[2])) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], sF.ADD, arguments.length <= 2 ? void 0 : arguments[2], !1 !== (arguments.length <= 3 ? void 0 : arguments[3]))
      }
      jU() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], sF.DELETE, arguments.length <= 1 ? void 0 : arguments[1]) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], sF.DELETE, arguments.length <= 2 ? void 0 : arguments[2])
      }
      bindTo(FF, cF, IF) {
        let KF = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const AF = FF.constructor[Symbol.metadata];
        IF || (IF = Object.keys(AF).filter((FF => !isNaN(Number(FF)))).map((FF => AF[FF].name)));
        const uF = () => {
          for (const KF of IF) {
            const IF = FF[KF];
            void 0 !== IF && (cF[KF] = IF)
          }
        };
        return KF && uF(), this.addCallback(FF[iF], sF.REPLACE, uF)
      }
      fn(FF) {
        this.uniqueRefIds.clear(), this.isTriggering = !0;
        for (let cF = 0, IF = FF.length; cF < IF; cF++) {
          const IF = FF[cF],
            KF = IF.refId,
            AF = IF.ref,
            uF = this.callbacks[KF];
          if (uF) {
            if ((IF.op & sF.DELETE) === sF.DELETE && CK.isSchema(IF.previousValue)) {
              const FF = IF.previousValue[iF],
                cF = this.callbacks[FF]?.[sF.DELETE];
              if (cF)
                for (let IF = cF.length - 1; IF >= 0; IF--) try {
                  cF[IF]()
                } catch (As) {
                  console.error(As)
                }
            }
            if (CK.isSchema(AF)) {
              if (!this.uniqueRefIds.has(KF)) {
                const FF = uF[sF.REPLACE];
                if (FF)
                  for (let cF = FF.length - 1; cF >= 0; cF--) try {
                    FF[cF]()
                  } catch (As) {
                    console.error(As)
                  }
              }
              const FF = uF[IF.field];
              if (FF)
                for (let cF = FF.length - 1; cF >= 0; cF--) try {
                  FF[cF](IF.value, IF.previousValue)
                } catch (As) {
                  console.error(As)
                }
            } else {
              const FF = IF.dynamicIndex ?? IF.field;
              if ((IF.op & sF.DELETE) === sF.DELETE) {
                if (void 0 !== IF.previousValue) {
                  const cF = uF[sF.DELETE];
                  if (cF)
                    for (let KF = cF.length - 1; KF >= 0; KF--) try {
                      cF[KF](IF.previousValue, FF)
                    } catch (As) {
                      console.error(As)
                    }
                }
                if ((IF.op & sF.ADD) === sF.ADD) {
                  const cF = uF[sF.ADD];
                  if (cF)
                    for (let KF = cF.length - 1; KF >= 0; KF--) try {
                      cF[KF](IF.value, FF)
                    } catch (As) {
                      console.error(As)
                    }
                }
              } else if ((IF.op & sF.ADD) === sF.ADD && IF.previousValue !== IF.value) {
                const cF = uF[sF.ADD];
                if (cF)
                  for (let KF = cF.length - 1; KF >= 0; KF--) try {
                    cF[KF](IF.value, FF)
                  } catch (As) {
                    console.error(As)
                  }
              }
              if (IF.value !== IF.previousValue) {
                const cF = uF[sF.REPLACE];
                if (cF)
                  for (let KF = cF.length - 1; KF >= 0; KF--) try {
                    cF[KF](FF, IF.value)
                  } catch (As) {
                    console.error(As)
                  }
              }
            }
            this.uniqueRefIds.add(KF)
          }
        }
        this.isTriggering = !1
      }
    }
    const Is = {
      get(FF) {
        if (FF instanceof NK) return new cs(FF);
        if ("eG" in FF.WJ) return new cs(FF.WJ.eG);
        throw new Error("Invalid room or decoder")
      },
      getLegacy(FF) {
        if (FF instanceof NK) return vK(FF);
        if ("eG" in FF.WJ) return vK(FF.WJ.eG);
        throw new Error("Invalid room or decoder")
      },
      getRawChanges: (FF, cF) => Fs(FF, cF)
    };
    class Ks {
      _free = [];
      _factory;
      _maxSize;
      constructor(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this._factory = FF, this._maxSize = cF.maxSize ?? 1 / 0;
        const IF = cF.preallocate ?? 0;
        for (let KF = 0; KF < IF; KF++) this._free.push(FF())
      }
      acquire() {
        return this._free.length > 0 ? this._free.pop() : this._factory()
      }
      release(FF) {
        CK.reset(FF), this._free.length < this._maxSize && this._free.push(FF)
      }
      get size() {
        return this._free.length
      }
    }

    function ss(FF) {
      return new Ks((() => new FF), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
    }
    pc("map", {
      constructor: sK
    }), pc("array", {
      constructor: IK
    }), pc("set", {
      constructor: uK
    }), pc("collection", {
      constructor: AK
    })
  },
  11128: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      __addDisposableResource: () => XF,
      __assign: () => AF,
      __asyncDelegator: () => eF,
      __asyncGenerator: () => MF,
      __asyncValues: () => DF,
      __await: () => fF,
      __awaiter: () => YF,
      __classPrivateFieldGet: () => PF,
      __classPrivateFieldIn: () => dF,
      __classPrivateFieldSet: () => TF,
      __createBinding: () => BF,
      __decorate: () => iF,
      __disposeResources: () => lF,
      __esDecorate: () => oF,
      __exportStar: () => JF,
      __extends: () => sF,
      __generator: () => zF,
      __importDefault: () => qF,
      __importStar: () => aF,
      __makeTemplateObject: () => LF,
      __metadata: () => QF,
      __param: () => bF,
      __propKey: () => GF,
      __read: () => VF,
      __rest: () => uF,
      __rewriteRelativeImportExtension: () => HF,
      __runInitializers: () => rF,
      __setFunctionName: () => kF,
      __spread: () => tF,
      __spreadArray: () => pF,
      __spreadArrays: () => RF,
      __values: () => SF,
      default: () => OF
    });
    var KF = function(FF, cF) {
      return KF = Object.setPrototypeOf || {
        __proto__: []
      }
      instanceof Array && function(FF, cF) {
        FF.__proto__ = cF
      } || function(FF, cF) {
        for (var IF in cF) Object.prototype.hasOwnProperty.call(cF, IF) && (FF[IF] = cF[IF])
      }, KF(FF, cF)
    };

    function sF(FF, cF) {
      if ("function" !== typeof cF && null !== cF) throw new TypeError("Class extends value " + String(cF) + " is not a constructor or null");

      function IF() {
        this.constructor = FF
      }
      KF(FF, cF), FF.prototype = null === cF ? Object.create(cF) : (IF.prototype = cF.prototype, new IF)
    }
    var AF = function() {
      return AF = Object.assign || function(FF) {
        for (var cF, IF = 1, KF = arguments.length; IF < KF; IF++)
          for (var sF in cF = arguments[IF]) Object.prototype.hasOwnProperty.call(cF, sF) && (FF[sF] = cF[sF]);
        return FF
      }, AF.apply(this, arguments)
    };

    function uF(FF, cF) {
      var IF = {};
      for (var KF in FF) Object.prototype.hasOwnProperty.call(FF, KF) && cF.indexOf(KF) < 0 && (IF[KF] = FF[KF]);
      if (null != FF && "function" === typeof Object.getOwnPropertySymbols) {
        var sF = 0;
        for (KF = Object.getOwnPropertySymbols(FF); sF < KF.length; sF++) cF.indexOf(KF[sF]) < 0 && Object.prototype.propertyIsEnumerable.call(FF, KF[sF]) && (IF[KF[sF]] = FF[KF[sF]])
      }
      return IF
    }

    function iF(FF, cF, IF, KF) {
      var sF, AF = arguments.length,
        uF = AF < 3 ? cF : null === KF ? KF = Object.getOwnPropertyDescriptor(cF, IF) : KF;
      if ("object" === typeof Reflect && "function" === typeof Reflect.decorate) uF = Reflect.decorate(FF, cF, IF, KF);
      else
        for (var iF = FF.length - 1; iF >= 0; iF--)(sF = FF[iF]) && (uF = (AF < 3 ? sF(uF) : AF > 3 ? sF(cF, IF, uF) : sF(cF, IF)) || uF);
      return AF > 3 && uF && Object.defineProperty(cF, IF, uF), uF
    }

    function bF(FF, cF) {
      return function(IF, KF) {
        cF(IF, KF, FF)
      }
    }

    function oF(FF, cF, IF, KF, sF, AF) {
      function uF(FF) {
        if (void 0 !== FF && "function" !== typeof FF) throw new TypeError("Function expected");
        return FF
      }
      for (var iF, bF = KF.kind, oF = "getter" === bF ? "get" : "setter" === bF ? "set" : "value", rF = !cF && FF ? KF.static ? FF : FF.prototype : null, GF = cF || (rF ? Object.getOwnPropertyDescriptor(rF, KF.name) : {}), kF = !1, QF = IF.length - 1; QF >= 0; QF--) {
        var YF = {};
        for (var zF in KF) YF[zF] = "access" === zF ? {} : KF[zF];
        for (var zF in KF.access) YF.access[zF] = KF.access[zF];
        YF.addInitializer = function(FF) {
          if (kF) throw new TypeError("Cannot add initializers after decoration has completed");
          AF.push(uF(FF || null))
        };
        var BF = (0, IF[QF])("accessor" === bF ? {
          get: GF.get,
          set: GF.set
        } : GF[oF], YF);
        if ("accessor" === bF) {
          if (void 0 === BF) continue;
          if (null === BF || "object" !== typeof BF) throw new TypeError("Object expected");
          (iF = uF(BF.get)) && (GF.get = iF), (iF = uF(BF.set)) && (GF.set = iF), (iF = uF(BF.init)) && sF.unshift(iF)
        } else(iF = uF(BF)) && ("field" === bF ? sF.unshift(iF) : GF[oF] = iF)
      }
      rF && Object.defineProperty(rF, KF.name, GF), kF = !0
    }

    function rF(FF, cF, IF) {
      for (var KF = arguments.length > 2, sF = 0; sF < cF.length; sF++) IF = KF ? cF[sF].call(FF, IF) : cF[sF].call(FF);
      return KF ? IF : void 0
    }

    function GF(FF) {
      return "symbol" === typeof FF ? FF : "".concat(FF)
    }

    function kF(FF, cF, IF) {
      return "symbol" === typeof cF && (cF = cF.description ? "[".concat(cF.description, "]") : ""), Object.defineProperty(FF, "name", {
        configurable: !0,
        value: IF ? "".concat(IF, " ", cF) : cF
      })
    }

    function QF(FF, cF) {
      if ("object" === typeof Reflect && "function" === typeof Reflect.metadata) return Reflect.metadata(FF, cF)
    }

    function YF(FF, cF, IF, KF) {
      return new(IF || (IF = Promise))((function(sF, AF) {
        function uF(FF) {
          try {
            bF(KF.next(FF))
          } catch (cF) {
            AF(cF)
          }
        }

        function iF(FF) {
          try {
            bF(KF.throw(FF))
          } catch (cF) {
            AF(cF)
          }
        }

        function bF(FF) {
          var cF;
          FF.done ? sF(FF.value) : (cF = FF.value, cF instanceof IF ? cF : new IF((function(FF) {
            FF(cF)
          }))).then(uF, iF)
        }
        bF((KF = KF.apply(FF, cF || [])).next())
      }))
    }

    function zF(FF, cF) {
      var IF, KF, sF, AF = {
          label: 0,
          sent: function() {
            if (1 & sF[0]) throw sF[1];
            return sF[1]
          },
          trys: [],
          ops: []
        },
        uF = Object.create(("function" === typeof Iterator ? Iterator : Object).prototype);
      return uF.next = iF(0), uF.throw = iF(1), uF.return = iF(2), "function" === typeof Symbol && (uF[Symbol.iterator] = function() {
        return this
      }), uF;

      function iF(iF) {
        return function(bF) {
          return function(iF) {
            if (IF) throw new TypeError("Generator is already executing.");
            for (; uF && (uF = 0, iF[0] && (AF = 0)), AF;) try {
              if (IF = 1, KF && (sF = 2 & iF[0] ? KF.return : iF[0] ? KF.throw || ((sF = KF.return) && sF.call(KF), 0) : KF.next) && !(sF = sF.call(KF, iF[1])).done) return sF;
              switch (KF = 0, sF && (iF = [2 & iF[0], sF.value]), iF[0]) {
                case 0:
                case 1:
                  sF = iF;
                  break;
                case 4:
                  return AF.label++, {
                    value: iF[1],
                    done: !1
                  };
                case 5:
                  AF.label++, KF = iF[1], iF = [0];
                  continue;
                case 7:
                  iF = AF.ops.pop(), AF.trys.pop();
                  continue;
                default:
                  if (!(sF = (sF = AF.trys).length > 0 && sF[sF.length - 1]) && (6 === iF[0] || 2 === iF[0])) {
                    AF = 0;
                    continue
                  }
                  if (3 === iF[0] && (!sF || iF[1] > sF[0] && iF[1] < sF[3])) {
                    AF.label = iF[1];
                    break
                  }
                  if (6 === iF[0] && AF.label < sF[1]) {
                    AF.label = sF[1], sF = iF;
                    break
                  }
                  if (sF && AF.label < sF[2]) {
                    AF.label = sF[2], AF.ops.push(iF);
                    break
                  }
                  sF[2] && AF.ops.pop(), AF.trys.pop();
                  continue
              }
              iF = cF.call(FF, AF)
            } catch (bF) {
              iF = [6, bF], KF = 0
            } finally {
              IF = sF = 0
            }
            if (5 & iF[0]) throw iF[1];
            return {
              value: iF[0] ? iF[1] : void 0,
              done: !0
            }
          }([iF, bF])
        }
      }
    }
    var BF = Object.create ? function(FF, cF, IF, KF) {
      void 0 === KF && (KF = IF);
      var sF = Object.getOwnPropertyDescriptor(cF, IF);
      sF && !("get" in sF ? !cF.__esModule : sF.writable || sF.configurable) || (sF = {
        enumerable: !0,
        get: function() {
          return cF[IF]
        }
      }), Object.defineProperty(FF, KF, sF)
    } : function(FF, cF, IF, KF) {
      void 0 === KF && (KF = IF), FF[KF] = cF[IF]
    };

    function JF(FF, cF) {
      for (var IF in FF) "default" === IF || Object.prototype.hasOwnProperty.call(cF, IF) || BF(cF, FF, IF)
    }

    function SF(FF) {
      var cF = "function" === typeof Symbol && Symbol.iterator,
        IF = cF && FF[cF],
        KF = 0;
      if (IF) return IF.call(FF);
      if (FF && "number" === typeof FF.length) return {
        next: function() {
          return FF && KF >= FF.length && (FF = void 0), {
            value: FF && FF[KF++],
            done: !FF
          }
        }
      };
      throw new TypeError(cF ? "Object is not iterable." : "Symbol.iterator is not defined.")
    }

    function VF(FF, cF) {
      var IF = "function" === typeof Symbol && FF[Symbol.iterator];
      if (!IF) return FF;
      var KF, sF, AF = IF.call(FF),
        uF = [];
      try {
        for (;
          (void 0 === cF || cF-- > 0) && !(KF = AF.next()).done;) uF.push(KF.value)
      } catch (iF) {
        sF = {
          error: iF
        }
      } finally {
        try {
          KF && !KF.done && (IF = AF.return) && IF.call(AF)
        } finally {
          if (sF) throw sF.error
        }
      }
      return uF
    }

    function tF() {
      for (var FF = [], cF = 0; cF < arguments.length; cF++) FF = FF.concat(VF(arguments[cF]));
      return FF
    }

    function RF() {
      for (var FF = 0, cF = 0, IF = arguments.length; cF < IF; cF++) FF += arguments[cF].length;
      var KF = Array(FF),
        sF = 0;
      for (cF = 0; cF < IF; cF++)
        for (var AF = arguments[cF], uF = 0, iF = AF.length; uF < iF; uF++, sF++) KF[sF] = AF[uF];
      return KF
    }

    function pF(FF, cF, IF) {
      if (IF || 2 === arguments.length)
        for (var KF, sF = 0, AF = cF.length; sF < AF; sF++) !KF && sF in cF || (KF || (KF = Array.prototype.slice.call(cF, 0, sF)), KF[sF] = cF[sF]);
      return FF.concat(KF || Array.prototype.slice.call(cF))
    }

    function fF(FF) {
      return this instanceof fF ? (this.v = FF, this) : new fF(FF)
    }

    function MF(FF, cF, IF) {
      if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
      var KF, sF = IF.apply(FF, cF || []),
        AF = [];
      return KF = Object.create(("function" === typeof AsyncIterator ? AsyncIterator : Object).prototype), uF("next"), uF("throw"), uF("return", (function(FF) {
        return function(cF) {
          return Promise.resolve(cF).then(FF, oF)
        }
      })), KF[Symbol.asyncIterator] = function() {
        return this
      }, KF;

      function uF(FF, cF) {
        sF[FF] && (KF[FF] = function(cF) {
          return new Promise((function(IF, KF) {
            AF.push([FF, cF, IF, KF]) > 1 || iF(FF, cF)
          }))
        }, cF && (KF[FF] = cF(KF[FF])))
      }

      function iF(FF, cF) {
        try {
          (IF = sF[FF](cF)).value instanceof fF ? Promise.resolve(IF.value.v).then(bF, oF) : rF(AF[0][2], IF)
        } catch (KF) {
          rF(AF[0][3], KF)
        }
        var IF
      }

      function bF(FF) {
        iF("next", FF)
      }

      function oF(FF) {
        iF("throw", FF)
      }

      function rF(FF, cF) {
        FF(cF), AF.shift(), AF.length && iF(AF[0][0], AF[0][1])
      }
    }

    function eF(FF) {
      var cF, IF;
      return cF = {}, KF("next"), KF("throw", (function(FF) {
        throw FF
      })), KF("return"), cF[Symbol.iterator] = function() {
        return this
      }, cF;

      function KF(KF, sF) {
        cF[KF] = FF[KF] ? function(cF) {
          return (IF = !IF) ? {
            value: fF(FF[KF](cF)),
            done: !1
          } : sF ? sF(cF) : cF
        } : sF
      }
    }

    function DF(FF) {
      if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
      var cF, IF = FF[Symbol.asyncIterator];
      return IF ? IF.call(FF) : (FF = SF(FF), cF = {}, KF("next"), KF("throw"), KF("return"), cF[Symbol.asyncIterator] = function() {
        return this
      }, cF);

      function KF(IF) {
        cF[IF] = FF[IF] && function(cF) {
          return new Promise((function(KF, sF) {
            (function(FF, cF, IF, KF) {
              Promise.resolve(KF).then((function(cF) {
                FF({
                  value: cF,
                  done: IF
                })
              }), cF)
            })(KF, sF, (cF = FF[IF](cF)).done, cF.value)
          }))
        }
      }
    }

    function LF(FF, cF) {
      return Object.defineProperty ? Object.defineProperty(FF, "raw", {
        value: cF
      }) : FF.raw = cF, FF
    }
    var CF = Object.create ? function(FF, cF) {
        Object.defineProperty(FF, "default", {
          enumerable: !0,
          value: cF
        })
      } : function(FF, cF) {
        FF.default = cF
      },
      xF = function(FF) {
        return xF = Object.getOwnPropertyNames || function(FF) {
          var cF = [];
          for (var IF in FF) Object.prototype.hasOwnProperty.call(FF, IF) && (cF[cF.length] = IF);
          return cF
        }, xF(FF)
      };

    function aF(FF) {
      if (FF && FF.__esModule) return FF;
      var cF = {};
      if (null != FF)
        for (var IF = xF(FF), KF = 0; KF < IF.length; KF++) "default" !== IF[KF] && BF(cF, FF, IF[KF]);
      return CF(cF, FF), cF
    }

    function qF(FF) {
      return FF && FF.__esModule ? FF : {
        default: FF
      }
    }

    function PF(FF, cF, IF, KF) {
      if ("a" === IF && !KF) throw new TypeError("Private accessor was defined without a getter");
      if ("function" === typeof cF ? FF !== cF || !KF : !cF.has(FF)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
      return "m" === IF ? KF : "a" === IF ? KF.call(FF) : KF ? KF.value : cF.get(FF)
    }

    function TF(FF, cF, IF, KF, sF) {
      if ("m" === KF) throw new TypeError("Private method is not writable");
      if ("a" === KF && !sF) throw new TypeError("Private accessor was defined without a setter");
      if ("function" === typeof cF ? FF !== cF || !sF : !cF.has(FF)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
      return "a" === KF ? sF.call(FF, IF) : sF ? sF.value = IF : cF.set(FF, IF), IF
    }

    function dF(FF, cF) {
      if (null === cF || "object" !== typeof cF && "function" !== typeof cF) throw new TypeError("Cannot use 'in' operator on non-object");
      return "function" === typeof FF ? cF === FF : FF.has(cF)
    }

    function XF(FF, cF, IF) {
      if (null !== cF && void 0 !== cF) {
        if ("object" !== typeof cF && "function" !== typeof cF) throw new TypeError("Object expected.");
        var KF, sF;
        if (IF) {
          if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
          KF = cF[Symbol.asyncDispose]
        }
        if (void 0 === KF) {
          if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
          KF = cF[Symbol.dispose], IF && (sF = KF)
        }
        if ("function" !== typeof KF) throw new TypeError("Object not disposable.");
        sF && (KF = function() {
          try {
            sF.call(this)
          } catch (FF) {
            return Promise.reject(FF)
          }
        }), FF.stack.push({
          value: cF,
          dispose: KF,
          async: IF
        })
      } else IF && FF.stack.push({
        async: !0
      });
      return cF
    }
    var yF = "function" === typeof SuppressedError ? SuppressedError : function(FF, cF, IF) {
      var KF = new Error(IF);
      return KF.name = "SuppressedError", KF.error = FF, KF.suppressed = cF, KF
    };

    function lF(FF) {
      function cF(cF) {
        FF.error = FF.hasError ? new yF(cF, FF.error, "An error was suppressed during disposal.") : cF, FF.hasError = !0
      }
      var IF, KF = 0;
      return function sF() {
        for (; IF = FF.stack.pop();) try {
          if (!IF.async && 1 === KF) return KF = 0, FF.stack.push(IF), Promise.resolve().then(sF);
          if (IF.dispose) {
            var AF = IF.dispose.call(IF.value);
            if (IF.async) return KF |= 2, Promise.resolve(AF).then(sF, (function(FF) {
              return cF(FF), sF()
            }))
          } else KF |= 1
        } catch (uF) {
          cF(uF)
        }
        if (1 === KF) return FF.hasError ? Promise.reject(FF.error) : Promise.resolve();
        if (FF.hasError) throw FF.error
      }()
    }

    function HF(FF, cF) {
      return "string" === typeof FF && /^\.\.?\//.test(FF) ? FF.replace(/\.(tsx)$|((?:\.d)?)((?:\.[^./]+?)?)\.([cm]?)ts$/i, (function(FF, IF, KF, sF, AF) {
        return IF ? cF ? ".jsx" : ".js" : !KF || sF && AF ? KF + sF + "." + AF.toLowerCase() + "js" : FF
      })) : FF
    }
    const OF = {
      __extends: sF,
      __assign: AF,
      __rest: uF,
      __decorate: iF,
      __param: bF,
      __esDecorate: oF,
      __runInitializers: rF,
      __propKey: GF,
      __setFunctionName: kF,
      __metadata: QF,
      __awaiter: YF,
      __generator: zF,
      __createBinding: BF,
      __exportStar: JF,
      __values: SF,
      __read: VF,
      __spread: tF,
      __spreadArrays: RF,
      __spreadArray: pF,
      __await: fF,
      __asyncGenerator: MF,
      __asyncDelegator: eF,
      __asyncValues: DF,
      __makeTemplateObject: LF,
      __importStar: aF,
      __importDefault: qF,
      __classPrivateFieldGet: PF,
      __classPrivateFieldSet: TF,
      __classPrivateFieldIn: dF,
      __addDisposableResource: XF,
      __disposeResources: lF,
      __rewriteRelativeImportExtension: HF
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);