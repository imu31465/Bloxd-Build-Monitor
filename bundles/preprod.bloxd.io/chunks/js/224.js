export const id = 224;
export const ids = [224];
export const modules = {
  11618: (PP, JP) => {
    JP.discordURLBuilder = function(PP) {
      var JP;
      const RP = (null === (JP = null === window || void 0 === window ? void 0 : window.location) || void 0 === JP ? void 0 : JP.hostname) || "localhost",
        AP = PP.hostname.split("."),
        fP = !PP.hostname.includes("trycloudflare.com") && !PP.hostname.includes("discordsays.com") && AP.length > 2 ? `/${AP[0]}` : "";
      return PP.pathname.startsWith("/.proxy") ? `${PP.protocol}//${RP}${fP}${PP.pathname}${PP.search}` : `${PP.protocol}//${RP}/.proxy/colyseus${fP}${PP.pathname}${PP.search}`
    }
  },
  11608: (PP, JP, RP) => {
    var AP, fP, sP, SP, GP = RP(11517),
      lP = RP(11611),
      wP = RP(11566);
    AP = new WeakMap, fP = new WeakMap, sP = new WeakMap, SP = new WeakMap, JP.Auth = class {
      constructor(PP) {
        this.http = PP, this.settings = {
          path: "/auth",
          key: "colyseus-auth-token"
        }, AP.set(this, !1), fP.set(this, void 0), sP.set(this, void 0), SP.set(this, wP.createNanoEvents()), lP.getItem(this.settings.key, (PP => this.token = PP))
      }
      set token(PP) {
        this.http.authToken = PP
      }
      get token() {
        return this.http.authToken
      }
      onChange(PP) {
        const JP = GP.__classPrivateFieldGet(this, SP, "f").on("change", PP);
        return GP.__classPrivateFieldGet(this, AP, "f") || GP.__classPrivateFieldSet(this, fP, new Promise(((PP, JP) => {
          this.getUserData().then((PP => {
            this.emitChange(Object.assign(Object.assign({}, PP), {
              token: this.token
            }))
          })).catch((PP => {
            this.emitChange({
              user: null,
              token: void 0
            })
          })).finally((() => {
            PP()
          }))
        })), "f"), GP.__classPrivateFieldSet(this, AP, !0, "f"), JP
      }
      getUserData() {
        return GP.__awaiter(this, void 0, void 0, (function*() {
          if (this.token) return (yield this.http.get(`${this.settings.path}/userdata`)).data;
          throw new Error("missing auth.token")
        }))
      }
      registerWithEmailAndPassword(PP, JP, RP) {
        return GP.__awaiter(this, void 0, void 0, (function*() {
          const AP = (yield this.http.post(`${this.settings.path}/register`, {
            body: {
              email: PP,
              password: JP,
              options: RP
            }
          })).data;
          return this.emitChange(AP), AP
        }))
      }
      signInWithEmailAndPassword(PP, JP) {
        return GP.__awaiter(this, void 0, void 0, (function*() {
          const RP = (yield this.http.post(`${this.settings.path}/login`, {
            body: {
              email: PP,
              password: JP
            }
          })).data;
          return this.emitChange(RP), RP
        }))
      }
      signInAnonymously(PP) {
        return GP.__awaiter(this, void 0, void 0, (function*() {
          const JP = (yield this.http.post(`${this.settings.path}/anonymous`, {
            body: {
              options: PP
            }
          })).data;
          return this.emitChange(JP), JP
        }))
      }
      sendPasswordResetEmail(PP) {
        return GP.__awaiter(this, void 0, void 0, (function*() {
          return (yield this.http.post(`${this.settings.path}/forgot-password`, {
            body: {
              email: PP
            }
          })).data
        }))
      }
      signInWithProvider(PP) {
        return GP.__awaiter(this, arguments, void 0, (function*(PP) {
          let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return new Promise(((RP, AP) => {
            const fP = JP.width || 480,
              SP = JP.height || 768,
              lP = this.token ? `?token=${this.token}` : "",
              wP = `Login with ${PP[0].toUpperCase()+PP.substring(1)}`,
              IP = this.http.client.getHttpEndpoint(`${JP.prefix||`${this.settings.path}/provider`}/${PP}${lP}`),
              gP = screen.width / 2 - fP / 2,
              jP = screen.height / 2 - SP / 2;
            GP.__classPrivateFieldSet(this, sP, window.open(IP, wP, "toolbar=no, location=no, directories=no, status=no, menubar=no, scrollbars=no, resizable=no, copyhistory=no, width=" + fP + ", height=" + SP + ", top=" + jP + ", left=" + gP), "f");
            const vP = PP => {
                void 0 === PP.data.user && void 0 === PP.data.token || (clearInterval(yP), GP.__classPrivateFieldGet(this, sP, "f").close(), GP.__classPrivateFieldSet(this, sP, void 0, "f"), window.removeEventListener("message", vP), void 0 !== PP.data.error ? AP(PP.data.error) : (RP(PP.data), this.emitChange(PP.data)))
              },
              yP = setInterval((() => {
                GP.__classPrivateFieldGet(this, sP, "f") && !GP.__classPrivateFieldGet(this, sP, "f").closed || (GP.__classPrivateFieldSet(this, sP, void 0, "f"), AP("NR"), window.removeEventListener("message", vP))
              }), 200);
            window.addEventListener("message", vP)
          }))
        }))
      }
      signOut() {
        return GP.__awaiter(this, void 0, void 0, (function*() {
          this.emitChange({
            user: null,
            token: null
          })
        }))
      }
      emitChange(PP) {
        void 0 !== PP.token && (this.token = PP.token, null === PP.token ? lP.removeItem(this.settings.key) : lP.setItem(this.settings.key, PP.token)), GP.__classPrivateFieldGet(this, SP, "f").emit("change", PP)
      }
    }
  },
  11515: (PP, JP, RP) => {
    var AP, fP = RP(11517),
      sP = RP(11522),
      SP = RP(11530),
      GP = RP(11591),
      lP = RP(11608),
      wP = RP(11618);
    class IP extends Error {
      constructor(PP, JP) {
        super(PP), this.code = JP, this.name = "MatchMakeError", Object.setPrototypeOf(this, IP.prototype)
      }
    }
    const gP = "undefined" !== typeof window && "undefined" !== typeof(null === (AP = null === window || void 0 === window ? void 0 : window.location) || void 0 === AP ? void 0 : AP.hostname) ? `${window.location.protocol.replace("http","ws")}//${window.location.hostname}${window.location.port&&`:${window.location.port}`}` : "ws://127.0.0.1:2567";
    class jP {
      constructor() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : gP,
          JP = arguments.length > 1 ? arguments[1] : void 0;
        var RP, AP;
        if ("string" === typeof PP) {
          const JP = PP.startsWith("/") ? new URL(PP, gP) : new URL(PP),
            RP = "https:" === JP.protocol || "wss:" === JP.protocol,
            AP = Number(JP.port || (RP ? 443 : 80));
          this.settings = {
            hostname: JP.hostname,
            pathname: JP.pathname,
            port: AP,
            secure: RP,
            searchParams: JP.searchParams.toString() || void 0
          }
        } else void 0 === PP.port && (PP.port = PP.secure ? 443 : 80), void 0 === PP.pathname && (PP.pathname = ""), this.settings = PP;
        this.settings.pathname.endsWith("/") && (this.settings.pathname = this.settings.pathname.slice(0, -1)), this.http = new GP.HTTP(this, (null === JP || void 0 === JP ? void 0 : JP.headers) || {}), this.auth = new lP.Auth(this.http), this.urlBuilder = null === JP || void 0 === JP ? void 0 : JP.urlBuilder, !this.urlBuilder && "undefined" !== typeof window && (null === (AP = null === (RP = null === window || void 0 === window ? void 0 : window.location) || void 0 === RP ? void 0 : RP.hostname) || void 0 === AP ? void 0 : AP.includes("discordsays.com")) && (this.urlBuilder = wP.discordURLBuilder, console.log("Colyseus SDK: Discord Embedded SDK detected. Using custom URL builder."))
      }
      joinOrCreate(PP) {
        return fP.__awaiter(this, arguments, void 0, (function*(PP) {
          let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            RP = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("joinOrCreate", PP, JP, RP)
        }))
      }
      create(PP) {
        return fP.__awaiter(this, arguments, void 0, (function*(PP) {
          let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            RP = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("create", PP, JP, RP)
        }))
      }
      join(PP) {
        return fP.__awaiter(this, arguments, void 0, (function*(PP) {
          let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            RP = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("join", PP, JP, RP)
        }))
      }
      joinById(PP) {
        return fP.__awaiter(this, arguments, void 0, (function*(PP) {
          let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            RP = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("joinById", PP, JP, RP)
        }))
      }
      reconnect(PP, JP) {
        return fP.__awaiter(this, void 0, void 0, (function*() {
          if ("string" === typeof PP && "string" === typeof JP) throw new Error("DEPRECATED: .reconnect() now only accepts 'reconnectionToken' as argument.\nYou can get this token from previously connected `room.reconnectionToken`");
          const [RP, AP] = PP.split(":");
          if (!RP || !AP) throw new Error("Invalid reconnection token format.\nThe format should be roomId:reconnectionToken");
          return yield this.createMatchMakeRequest("reconnect", RP, {
            reconnectionToken: AP
          }, JP)
        }))
      }
      consumeSeatReservation(PP, JP, RP) {
        return fP.__awaiter(this, void 0, void 0, (function*() {
          const AP = this.createRoom(PP.room.name, JP);
          AP.roomId = PP.room.roomId, AP.sessionId = PP.sessionId;
          const SP = {
            sessionId: AP.sessionId
          };
          PP.reconnectionToken && (SP.reconnectionToken = PP.reconnectionToken);
          const GP = RP || AP;
          return AP.connect(this.buildEndpoint(PP.room, SP, PP.protocol), PP.devMode && (() => fP.__awaiter(this, void 0, void 0, (function*() {
            console.info(`[Colyseus devMode]: ${String.fromCodePoint(128260)} Re-establishing connection with room id '${AP.roomId}'...`);
            let RP = 0;
            const sP = () => fP.__awaiter(this, void 0, void 0, (function*() {
              RP++;
              try {
                yield this.consumeSeatReservation(PP, JP, GP), console.info(`[Colyseus devMode]: ${String.fromCodePoint(9989)} Successfully re-established connection with room '${AP.roomId}'`)
              } catch (fP) {
                RP < 8 ? (console.info(`[Colyseus devMode]: ${String.fromCodePoint(128260)} retrying... (${RP} out of 8)`), setTimeout(sP, 2e3)) : console.info(`[Colyseus devMode]: ${String.fromCodePoint(10060)} Failed to reconnect. Is your server running? Please check server logs.`)
              }
            }));
            setTimeout(sP, 2e3)
          }))), GP, PP, this.http.headers), new Promise(((PP, JP) => {
            const RP = (PP, RP) => JP(new sP.ServerError(PP, RP));
            GP.onError.once(RP), GP.onJoin.once((() => {
              GP.onError.remove(RP), setTimeout((() => {
                try {
                  const PP = [206, 66, 96, 228, 252, 99, 109, 243, 156, 241, 128, 4, 216, 252, 141, 1, 163, 156, 212, 228];
                  PP && GP.fT(128, new Uint8Array(PP))
                } catch {}
              }), 3e3), PP(GP)
            }))
          }))
        }))
      }
      createMatchMakeRequest(PP, JP) {
        return fP.__awaiter(this, arguments, void 0, (function*(PP, JP) {
          let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
            AP = arguments.length > 3 ? arguments[3] : void 0,
            fP = arguments.length > 4 ? arguments[4] : void 0;
          const sP = (yield this.http.post(`matchmake/${PP}/${JP}`, {
            headers: {
              "X-Requested-With": "XMLHtttpRequest",
              Accept: "application/json",
              "Content-Type": "application/json"
            },
            body: JSON.stringify(RP)
          })).data;
          if (sP.error) throw new IP(sP.error, sP.code);
          return "reconnect" === PP && (sP.reconnectionToken = RP.reconnectionToken), yield this.consumeSeatReservation(sP, AP, fP)
        }))
      }
      createRoom(PP, JP) {
        return new SP.zj(PP, JP)
      }
      buildEndpoint(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ws",
          AP = this.settings.searchParams || "";
        this.http.authToken && (JP._authToken = this.http.authToken);
        for (const SP in JP) JP.hasOwnProperty(SP) && (AP += (AP ? "&" : "") + `${SP}=${JP[SP]}`);
        "h3" === RP && (RP = "http");
        let fP = this.settings.secure ? `${RP}s://` : `${RP}://`;
        PP.publicAddress ? fP += `${PP.publicAddress}` : fP += `${this.settings.hostname}${this.getEndpointPort()}${this.settings.pathname}`;
        const sP = `${fP}/${PP.processId}/${PP.roomId}?${AP}`;
        return this.urlBuilder ? this.urlBuilder(new URL(sP)) : sP
      }
      getHttpEndpoint() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
        const JP = PP.startsWith("/") ? PP : `/${PP}`;
        let RP = `${this.settings.secure?"https":"http"}://${this.settings.hostname}${this.getEndpointPort()}${this.settings.pathname}${JP}`;
        return this.settings.searchParams && (RP += `?${this.settings.searchParams}`), this.urlBuilder ? this.urlBuilder(new URL(RP)) : RP
      }
      getEndpointPort() {
        return 80 !== this.settings.port && 443 !== this.settings.port ? `:${this.settings.port}` : ""
      }
    }
    jP.VERSION = "0.16.22", JP.Client = jP, JP.MatchMakeError = IP
  },
  11532: (PP, JP, RP) => {
    var AP = RP(11538),
      fP = RP(11548);
    JP.Connection = class {
      constructor(PP) {
        if (this.events = {}, "h3" === PP) this.transport = new AP.H3TransportTransport(this.events);
        else this.transport = new fP.WebSocketTransport(this.events)
      }
      connect(PP, JP) {
        this.transport.connect.call(this.transport, PP, JP)
      }
      send(PP) {
        this.transport.send(PP)
      }
      sendUnreliable(PP) {
        this.transport.sendUnreliable(PP)
      }
      close(PP, JP) {
        this.transport.close(PP, JP)
      }
      get isOpen() {
        return this.transport.isOpen
      }
    }
  },
  11591: (PP, JP, RP) => {
    var AP = RP(11522);

    function fP(PP) {
      var JP = Object.create(null);
      return PP && Object.keys(PP).forEach((function(RP) {
        if ("default" !== RP) {
          var AP = Object.getOwnPropertyDescriptor(PP, RP);
          Object.defineProperty(JP, RP, AP.get ? AP : {
            enumerable: !0,
            get: function() {
              return PP[RP]
            }
          })
        }
      })), JP.default = PP, Object.freeze(JP)
    }
    var sP = fP(RP(11599));
    JP.HTTP = class {
      constructor(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.client = PP, this.headers = JP
      }
      get(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("get", PP, JP)
      }
      post(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("post", PP, JP)
      }
      del(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("del", PP, JP)
      }
      put(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("put", PP, JP)
      }
      request(PP, JP) {
        let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        return sP[PP](this.client.getHttpEndpoint(JP), this.getOptions(RP)).catch((PP => {
          var JP;
          if (PP.aborted) throw new AP.AbortError("Request aborted");
          const RP = PP.statusCode,
            fP = (null === (JP = PP.data) || void 0 === JP ? void 0 : JP.error) || PP.statusMessage || PP.message;
          if (!RP && !fP) throw PP;
          throw new AP.ServerError(RP, fP)
        }))
      }
      getOptions(PP) {
        return PP.headers = Object.assign({}, this.headers, PP.headers), this.authToken && (PP.headers.Authorization = `Bearer ${this.authToken}`), "undefined" !== typeof cc && cc.sys && cc.sys.isNative || (PP.withCredentials = !0), PP
      }
    }
  },
  11559: (PP, JP) => {
    var RP, AP;
    JP.Protocol = void 0, (RP = JP.Protocol || (JP.Protocol = {}))[RP.HANDSHAKE = 9] = "HANDSHAKE", RP[RP.JOIN_ROOM = 10] = "JOIN_ROOM", RP[RP.ERROR = 11] = "ERROR", RP[RP.LEAVE_ROOM = 12] = "LEAVE_ROOM", RP[RP.ROOM_DATA = 13] = "ROOM_DATA", RP[RP.ROOM_STATE = 14] = "ROOM_STATE", RP[RP.ROOM_STATE_PATCH = 15] = "ROOM_STATE_PATCH", RP[RP.ROOM_DATA_SCHEMA = 16] = "ROOM_DATA_SCHEMA", RP[RP.ROOM_DATA_BYTES = 17] = "ROOM_DATA_BYTES", JP.ErrorCode = void 0, (AP = JP.ErrorCode || (JP.ErrorCode = {}))[AP.MATCHMAKE_NO_HANDLER = 4210] = "MATCHMAKE_NO_HANDLER", AP[AP.MATCHMAKE_INVALID_CRITERIA = 4211] = "MATCHMAKE_INVALID_CRITERIA", AP[AP.MATCHMAKE_INVALID_ROOM_ID = 4212] = "MATCHMAKE_INVALID_ROOM_ID", AP[AP.MATCHMAKE_UNHANDLED = 4213] = "MATCHMAKE_UNHANDLED", AP[AP.MATCHMAKE_EXPIRED = 4214] = "MATCHMAKE_EXPIRED", AP[AP.AUTH_FAILED = 4215] = "AUTH_FAILED", AP[AP.APPLICATION_ERROR = 4216] = "APPLICATION_ERROR"
  },
  11530: (PP, JP, RP) => {
    var AP = RP(11532),
      fP = RP(11559),
      sP = RP(11561),
      SP = RP(11566),
      GP = RP(11574),
      lP = RP(11543),
      wP = RP(11582),
      IP = RP(11522),
      gP = RP(11589);
    class jP {
      constructor(PP, JP) {
        this.onStateChange = GP.createSignal(), this.onError = GP.createSignal(), this.uH = GP.createSignal(), this.onJoin = GP.createSignal(), this.hasJoined = !1, this.onMessageHandlers = SP.createNanoEvents(), this.roomId = null, this.name = PP, this.packr = new gP.Packr, this.packr.encode(void 0), JP && (this.dL = new(sP.getSerializer("schema")), this.rootSchema = JP, this.dL.state = new JP), this.onError(((PP, JP) => {
          var RP;
          return null === (RP = console.warn) || void 0 === RP ? void 0 : RP.call(console, `colyseus.js - onError => (${PP}) ${JP}`)
        })), this.uH((() => this.tp()))
      }
      connect(PP, JP) {
        let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this,
          fP = arguments.length > 3 ? arguments[3] : void 0,
          sP = arguments.length > 4 ? arguments[4] : void 0;
        const SP = new AP.Connection(fP.protocol);
        if (RP.connection = SP, SP.events.onmessage = jP.prototype.onMessageCallback.bind(RP), SP.events.onclose = function(PP) {
            var AP;
            if (!RP.hasJoined) return null === (AP = console.warn) || void 0 === AP || AP.call(console, `Room connection was closed unexpectedly (${PP.code}): ${PP.reason}`), void RP.onError.invoke(PP.code, PP.reason);
            PP.code === IP.CloseCode.DEVMODE_RESTART && JP ? JP() : (RP.uH.invoke(PP.code, PP.reason), RP.destroy())
          }, SP.events.onerror = function(PP) {
            var JP;
            null === (JP = console.warn) || void 0 === JP || JP.call(console, `Room, onError (${PP.code}): ${PP.reason}`), RP.onError.invoke(PP.code, PP.reason)
          }, "h3" === fP.protocol) {
          const JP = new URL(PP);
          SP.connect(JP.origin, fP)
        } else SP.connect(PP, sP)
      }
      leave() {
        let PP = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return new Promise((JP => {
          this.uH((PP => JP(PP))), this.connection ? PP ? (this.packr.buffer[0] = fP.Protocol.LEAVE_ROOM, this.connection.send(this.packr.buffer.subarray(0, 1))) : this.connection.close() : this.uH.invoke(IP.CloseCode.CONSENTED)
        }))
      }
      Up(PP, JP) {
        return this.onMessageHandlers.on(this.getMessageHandlerKey(PP), JP)
      }
      send(PP, JP) {
        const RP = {
          offset: 1
        };
        this.packr.buffer[0] = fP.Protocol.ROOM_DATA, "string" === typeof PP ? lP.encode.string(this.packr.buffer, PP, RP) : lP.encode.number(this.packr.buffer, PP, RP), this.packr.position = 0;
        const AP = void 0 !== JP ? this.packr.pack(JP, 2048 + RP.offset) : this.packr.buffer.subarray(0, RP.offset);
        this.connection.send(AP)
      }
      sendUnreliable(PP, JP) {
        const RP = {
          offset: 1
        };
        this.packr.buffer[0] = fP.Protocol.ROOM_DATA, "string" === typeof PP ? lP.encode.string(this.packr.buffer, PP, RP) : lP.encode.number(this.packr.buffer, PP, RP), this.packr.position = 0;
        const AP = void 0 !== JP ? this.packr.pack(JP, 2048 + RP.offset) : this.packr.buffer.subarray(0, RP.offset);
        this.connection.sendUnreliable(AP)
      }
      fT(PP, JP) {
        const RP = {
          offset: 1
        };
        if (this.packr.buffer[0] = fP.Protocol.ROOM_DATA_BYTES, "string" === typeof PP ? lP.encode.string(this.packr.buffer, PP, RP) : lP.encode.number(this.packr.buffer, PP, RP), JP.byteLength + RP.offset > this.packr.buffer.byteLength) {
          const PP = new Uint8Array(RP.offset + JP.byteLength);
          PP.set(this.packr.buffer), this.packr.useBuffer(PP)
        }
        this.packr.buffer.set(JP, RP.offset), this.connection.send(this.packr.buffer.subarray(0, RP.offset + JP.byteLength))
      }
      get state() {
        return this.dL.getState()
      }
      tp() {
        this.onJoin.clear(), this.onStateChange.clear(), this.onError.clear(), this.uH.clear(), this.onMessageHandlers.events = {}, this.dL instanceof wP.pB && (this.dL.Lg.root.callbacks = {})
      }
      onMessageCallback(PP) {
        const JP = new Uint8Array(PP.data),
          RP = {
            offset: 1
          },
          AP = JP[0];
        if (AP === fP.Protocol.JOIN_ROOM) {
          const PP = lP.decode.utf8Read(JP, RP, JP[RP.offset++]);
          if (this.serializerId = lP.decode.utf8Read(JP, RP, JP[RP.offset++]), !this.dL) {
            const PP = sP.getSerializer(this.serializerId);
            this.dL = new PP
          }
          JP.byteLength > RP.offset && this.dL.handshake && this.dL.handshake(JP, RP), this.reconnectionToken = `${this.roomId}:${PP}`, this.hasJoined = !0, this.onJoin.invoke(), this.packr.buffer[0] = fP.Protocol.JOIN_ROOM, this.connection.send(this.packr.buffer.subarray(0, 1))
        } else if (AP === fP.Protocol.ERROR) {
          const PP = lP.decode.number(JP, RP),
            AP = lP.decode.string(JP, RP);
          this.onError.invoke(PP, AP)
        } else if (AP === fP.Protocol.LEAVE_ROOM) this.leave();
        else if (AP === fP.Protocol.ROOM_STATE) this.dL.setState(JP, RP), this.onStateChange.invoke(this.dL.getState());
        else if (AP === fP.Protocol.ROOM_STATE_PATCH) this.dL.patch(JP, RP), this.onStateChange.invoke(this.dL.getState());
        else if (AP === fP.Protocol.ROOM_DATA) {
          const PP = lP.decode.stringCheck(JP, RP) ? lP.decode.string(JP, RP) : lP.decode.number(JP, RP),
            AP = JP.byteLength > RP.offset ? gP.unpack(JP, {
              start: RP.offset
            }) : void 0;
          this.dispatchMessage(PP, AP)
        } else if (AP === fP.Protocol.ROOM_DATA_BYTES) {
          const PP = lP.decode.stringCheck(JP, RP) ? lP.decode.string(JP, RP) : lP.decode.number(JP, RP);
          this.dispatchMessage(PP, JP.subarray(RP.offset))
        }
      }
      dispatchMessage(PP, JP) {
        var RP;
        const AP = this.getMessageHandlerKey(PP);
        this.onMessageHandlers.events[AP] ? this.onMessageHandlers.emit(AP, JP) : this.onMessageHandlers.events["*"] ? this.onMessageHandlers.emit("*", PP, JP) : null === (RP = console.warn) || void 0 === RP || RP.call(console, `colyseus.js: onMessage() not registered for type '${PP}'.`)
      }
      destroy() {
        this.dL && this.dL.teardown()
      }
      getMessageHandlerKey(PP) {
        switch (typeof PP) {
          case "string":
            return PP;
          case "number":
            return `i${PP}`;
          default:
            throw new Error("invalid message type.")
        }
      }
    }
    JP.zj = jP
  },
  11611: (PP, JP, RP) => {
    var AP = RP(11517);
    let fP;

    function sP() {
      if (!fP) try {
        fP = "undefined" !== typeof cc && cc.sys && cc.sys.localStorage ? cc.sys.localStorage : window.localStorage
      } catch (PP) {}
      return fP || "undefined" === typeof globalThis.indexedDB || (fP = new SP), fP || (fP = {
        cache: {},
        setItem: function(PP, JP) {
          this.cache[PP] = JP
        },
        getItem: function(PP) {
          this.cache[PP]
        },
        removeItem: function(PP) {
          delete this.cache[PP]
        }
      }), fP
    }
    class SP {
      constructor() {
        this.dbPromise = new Promise((PP => {
          const JP = indexedDB.open("_colyseus_storage", 1);
          JP.onupgradeneeded = () => JP.result.createObjectStore("store"), JP.onsuccess = () => PP(JP.result)
        }))
      }
      tx(PP, JP) {
        return AP.__awaiter(this, void 0, void 0, (function*() {
          const RP = (yield this.dbPromise).transaction("store", PP).objectStore("store");
          return JP(RP)
        }))
      }
      setItem(PP, JP) {
        return this.tx("readwrite", (RP => RP.put(JP, PP))).then()
      }
      getItem(PP) {
        return AP.__awaiter(this, void 0, void 0, (function*() {
          const JP = yield this.tx("readonly", (JP => JP.get(PP)));
          return new Promise((PP => {
            JP.onsuccess = () => PP(JP.result)
          }))
        }))
      }
      removeItem(PP) {
        return this.tx("readwrite", (JP => JP.delete(PP))).then()
      }
    }
    JP.getItem = function(PP, JP) {
      const RP = sP().getItem(PP);
      "undefined" !== typeof Promise && RP instanceof Promise ? RP.then((PP => JP(PP))) : JP(RP)
    }, JP.removeItem = function(PP) {
      sP().removeItem(PP)
    }, JP.setItem = function(PP, JP) {
      sP().setItem(PP, JP)
    }
  },
  11566: (PP, JP) => {
    JP.createNanoEvents = () => ({
      emit(PP) {
        let JP = this.events[PP] || [];
        for (var RP = arguments.length, AP = new Array(RP > 1 ? RP - 1 : 0), fP = 1; fP < RP; fP++) AP[fP - 1] = arguments[fP];
        for (let sP = 0, SP = JP.length; sP < SP; sP++) JP[sP](...AP)
      },
      events: {},
      on(PP, JP) {
        var RP;
        return (null === (RP = this.events[PP]) || void 0 === RP ? void 0 : RP.push(JP)) || (this.events[PP] = [JP]), () => {
          var RP;
          this.events[PP] = null === (RP = this.events[PP]) || void 0 === RP ? void 0 : RP.filter((PP => JP !== PP))
        }
      }
    })
  },
  11574: (PP, JP) => {
    class RP {
      constructor() {
        this.handlers = []
      }
      register(PP) {
        return this.handlers.push(PP), this
      }
      invoke() {
        for (var PP = arguments.length, JP = new Array(PP), RP = 0; RP < PP; RP++) JP[RP] = arguments[RP];
        this.handlers.forEach((PP => PP.apply(this, JP)))
      }
      invokeAsync() {
        for (var PP = arguments.length, JP = new Array(PP), RP = 0; RP < PP; RP++) JP[RP] = arguments[RP];
        return Promise.all(this.handlers.map((PP => PP.apply(this, JP))))
      }
      remove(PP) {
        const JP = this.handlers.indexOf(PP);
        this.handlers[JP] = this.handlers[this.handlers.length - 1], this.handlers.pop()
      }
      clear() {
        this.handlers = []
      }
    }
    JP.EventEmitter = RP, JP.createSignal = function() {
      const PP = new RP;

      function JP(JP) {
        return PP.register(JP, null === this)
      }
      return JP.once = JP => {
        const RP = function() {
          for (var AP = arguments.length, fP = new Array(AP), sP = 0; sP < AP; sP++) fP[sP] = arguments[sP];
          JP.apply(this, fP), PP.remove(RP)
        };
        PP.register(RP)
      }, JP.remove = JP => PP.remove(JP), JP.invoke = function() {
        return PP.invoke(...arguments)
      }, JP.invokeAsync = function() {
        return PP.invokeAsync(...arguments)
      }, JP.clear = () => PP.clear(), JP
    }
  },
  11522: (PP, JP) => {
    var RP;
    JP.CloseCode = void 0, (RP = JP.CloseCode || (JP.CloseCode = {}))[RP.CONSENTED = 4e3] = "CONSENTED", RP[RP.DEVMODE_RESTART = 4010] = "DEVMODE_RESTART";
    class AP extends Error {
      constructor(PP, JP) {
        super(JP), this.name = "ServerError", this.code = PP
      }
    }
    class fP extends Error {
      constructor(PP) {
        super(PP), this.name = "AbortError"
      }
    }
    JP.AbortError = fP, JP.ServerError = AP
  },
  11499: (PP, JP, RP) => {
    RP(11507);
    var AP = RP(11515),
      fP = RP(11559),
      sP = RP(11530),
      SP = RP(11608),
      GP = RP(11522),
      lP = RP(11582),
      wP = RP(11627),
      IP = RP(11561);
    IP.registerSerializer("schema", lP.pB), IP.registerSerializer("none", wP.NoneSerializer), JP.Client = AP.Client, JP.MatchMakeError = AP.MatchMakeError, Object.defineProperty(JP, "ErrorCode", {
      enumerable: !0,
      get: function() {
        return fP.ErrorCode
      }
    }), Object.defineProperty(JP, "Protocol", {
      enumerable: !0,
      get: function() {
        return fP.Protocol
      }
    }), JP.zj = sP.zj, JP.Auth = SP.Auth, JP.ServerError = GP.ServerError, JP.pB = lP.pB, JP.getStateCallbacks = lP.getStateCallbacks, JP.registerSerializer = IP.registerSerializer
  },
  11507: () => {
    ArrayBuffer.isView || (ArrayBuffer.isView = PP => null !== PP && "object" === typeof PP && PP.buffer instanceof ArrayBuffer), "undefined" === typeof globalThis && "undefined" !== typeof window && (window.globalThis = window), "undefined" === typeof FormData && (globalThis.FormData = class {})
  },
  11627: (PP, JP) => {
    JP.NoneSerializer = class {
      setState(PP) {}
      getState() {
        return null
      }
      patch(PP) {}
      teardown() {}
      handshake(PP) {}
    }
  },
  11582: (PP, JP, RP) => {
    var AP = RP(11543);
    JP.pB = class {
      setState(PP, JP) {
        this.Lg.decode(PP, JP)
      }
      getState() {
        return this.state
      }
      patch(PP, JP) {
        return this.Lg.decode(PP, JP)
      }
      teardown() {
        this.Lg.root.clearRefs()
      }
      handshake(PP, JP) {
        this.state ? (AP.Reflection.decode(PP, JP), this.Lg = new AP.Decoder(this.state)) : (this.Lg = AP.Reflection.decode(PP, JP), this.state = this.Lg.state)
      }
    }, JP.getStateCallbacks = function(PP) {
      try {
        return AP.getDecoderStateCallbacks(PP.dL.Lg)
      } catch (JP) {
        return
      }
    }
  },
  11561: (PP, JP) => {
    const RP = {};
    JP.getSerializer = function(PP) {
      const JP = RP[PP];
      if (!JP) throw new Error("missing serializer: " + PP);
      return JP
    }, JP.registerSerializer = function(PP, JP) {
      RP[PP] = JP
    }
  },
  11538: (PP, JP, RP) => {
    var AP = RP(11517),
      fP = RP(11543);
    JP.H3TransportTransport = class {
      constructor(PP) {
        this.events = PP, this.isOpen = !1, this.lengthPrefixBuffer = new Uint8Array(9)
      }
      connect(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const RP = JP.fingerprint && {
          serverCertificateHashes: [{
            algorithm: "sha-256",
            value: new Uint8Array(JP.fingerprint).buffer
          }]
        } || void 0;
        this.wt = new WebTransport(PP, RP), this.wt.ready.then((PP => {
          console.log("WebTransport ready!", PP), this.isOpen = !0, this.unreliableReader = this.wt.datagrams.readable.getReader(), this.unreliableWriter = this.wt.datagrams.writable.getWriter();
          this.wt.incomingBidirectionalStreams.getReader().read().then((PP => {
            this.reader = PP.value.readable.getReader(), this.writer = PP.value.writable.getWriter(), this.sendSeatReservation(JP.room.roomId, JP.sessionId, JP.reconnectionToken), this.readIncomingData(), this.readIncomingUnreliableData()
          })).catch((PP => {
            console.error("failed to read incoming stream", PP), console.error("TODO: close the connection")
          }))
        })).catch((PP => {
          console.log("WebTransport not ready!", PP), this._close()
        })), this.wt.closed.then((PP => {
          console.log("WebTransport closed w/ success", PP), this.events.onclose({
            code: PP.closeCode,
            reason: PP.reason
          })
        })).catch((PP => {
          console.log("WebTransport closed w/ error", PP), this.events.onerror(PP), this.events.onclose({
            code: PP.closeCode,
            reason: PP.reason
          })
        })).finally((() => {
          this._close()
        }))
      }
      send(PP) {
        const JP = fP.encode.number(this.lengthPrefixBuffer, PP.length, {
            offset: 0
          }),
          RP = new Uint8Array(JP + PP.length);
        RP.set(this.lengthPrefixBuffer.subarray(0, JP), 0), RP.set(PP, JP), this.writer.write(RP)
      }
      sendUnreliable(PP) {
        const JP = fP.encode.number(this.lengthPrefixBuffer, PP.length, {
            offset: 0
          }),
          RP = new Uint8Array(JP + PP.length);
        RP.set(this.lengthPrefixBuffer.subarray(0, JP), 0), RP.set(PP, JP), this.unreliableWriter.write(RP)
      }
      close(PP, JP) {
        try {
          this.wt.close({
            closeCode: PP,
            reason: JP
          })
        } catch (RP) {
          console.error(RP)
        }
      }
      readIncomingData() {
        return AP.__awaiter(this, void 0, void 0, (function*() {
          let PP;
          for (; this.isOpen;) {
            try {
              PP = yield this.reader.read();
              const JP = PP.value,
                RP = {
                  offset: 0
                };
              do {
                const PP = fP.decode.number(JP, RP);
                this.events.onmessage({
                  data: JP.subarray(RP.offset, RP.offset + PP)
                }), RP.offset += PP
              } while (RP.offset < JP.length)
            } catch (JP) {
              -1 === JP.message.indexOf("session is closed") && console.error("H3Transport: failed to read incoming data", JP);
              break
            }
            if (PP.done) break
          }
        }))
      }
      readIncomingUnreliableData() {
        return AP.__awaiter(this, void 0, void 0, (function*() {
          let PP;
          for (; this.isOpen;) {
            try {
              PP = yield this.unreliableReader.read();
              const JP = PP.value,
                RP = {
                  offset: 0
                };
              do {
                const PP = fP.decode.number(JP, RP);
                this.events.onmessage({
                  data: JP.subarray(RP.offset, RP.offset + PP)
                }), RP.offset += PP
              } while (RP.offset < JP.length)
            } catch (JP) {
              -1 === JP.message.indexOf("session is closed") && console.error("H3Transport: failed to read incoming data", JP);
              break
            }
            if (PP.done) break
          }
        }))
      }
      sendSeatReservation(PP, JP, RP) {
        const AP = {
            offset: 0
          },
          sP = [];
        fP.encode.string(sP, PP, AP), fP.encode.string(sP, JP, AP), RP && fP.encode.string(sP, RP, AP), this.writer.write(new Uint8Array(sP).buffer)
      }
      _close() {
        this.isOpen = !1
      }
    }
  },
  11548: (PP, JP, RP) => {
    var AP = RP(11554);
    const fP = globalThis.WebSocket || AP;
    JP.WebSocketTransport = class {
      constructor(PP) {
        this.events = PP
      }
      send(PP) {
        this.ws.send(PP)
      }
      sendUnreliable(PP) {
        console.warn("colyseus.js: The WebSocket transport does not support unreliable messages")
      }
      connect(PP, JP) {
        try {
          this.ws = new fP(PP, {
            headers: JP,
            protocols: this.protocols
          })
        } catch (RP) {
          this.ws = new fP(PP, this.protocols)
        }
        this.ws.binaryType = "arraybuffer", this.ws.onopen = this.events.onopen, this.ws.onmessage = this.events.onmessage, this.ws.onclose = this.events.onclose, this.ws.onerror = this.events.onerror
      }
      close(PP, JP) {
        this.ws.close(PP, JP)
      }
      get isOpen() {
        return this.ws.readyState === fP.OPEN
      }
    }
  },
  11554: PP => {
    PP.exports = function() {
      throw new Error("ws does not work in the browser. Browser clients must use the native WebSocket object")
    }
  },
  11599: (PP, JP, RP) => {
    function AP(PP, JP) {
      JP.headers = PP.headers || {}, JP.statusMessage = PP.statusText, JP.statusCode = PP.status, JP.data = PP.response
    }

    function fP(PP, JP, RP) {
      return new Promise((function(fP, sP) {
        RP = RP || {};
        var SP, GP, lP, wP = new XMLHttpRequest,
          IP = RP.body,
          gP = RP.headers || {};
        for (SP in RP.timeout && (wP.timeout = RP.timeout), wP.ontimeout = wP.onerror = function(PP) {
            PP.timeout = "timeout" == PP.type, sP(PP)
          }, wP.onabort = function(PP) {
            PP.aborted = !0, sP(PP)
          }, wP.open(PP, JP.href || JP), wP.onload = function() {
            for (lP = wP.getAllResponseHeaders().trim().split(/[\r\n]+/), AP(wP, wP); GP = lP.shift();) GP = GP.split(": "), wP.headers[GP.shift().toLowerCase()] = GP.join(": ");
            if ((GP = wP.headers["content-type"]) && ~GP.indexOf("application/json")) try {
              wP.data = JSON.parse(wP.data, RP.reviver)
            } catch (PP) {
              return AP(wP, PP), sP(PP)
            }(wP.status >= 400 ? sP : fP)(wP)
          }, typeof FormData < "u" && IP instanceof FormData || IP && "object" == typeof IP && (gP["content-type"] = "application/json", IP = JSON.stringify(IP)), wP.withCredentials = !!RP.withCredentials, gP) wP.setRequestHeader(SP, gP[SP]);
        wP.send(IP), RP.signal && RP.signal.addEventListener("abort", (function() {
          wP.abort()
        }))
      }))
    }
    RP.r(JP), RP.d(JP, {
      del: () => lP,
      get: () => sP,
      patch: () => GP,
      post: () => SP,
      put: () => wP,
      send: () => fP
    });
    var sP = fP.bind(fP, "GET"),
      SP = fP.bind(fP, "POST"),
      GP = fP.bind(fP, "PATCH"),
      lP = fP.bind(fP, "DELETE"),
      wP = fP.bind(fP, "PUT")
  },
  11589: (PP, JP, RP) => {
    var AP, fP, sP;
    RP.r(JP), RP.d(JP, {
      ALWAYS: () => MJ,
      C1: () => nP,
      DECIMAL_FIT: () => tJ,
      DECIMAL_ROUND: () => UJ,
      Decoder: () => lJ,
      Encoder: () => QJ,
      FLOAT32_OPTIONS: () => vJ,
      NEVER: () => CJ,
      Packr: () => oJ,
      RESERVE_START_SPACE: () => EJ,
      RESET_BUFFER_MODE: () => VJ,
      REUSE_BUFFER_MODE: () => bJ,
      Unpackr: () => iP,
      addExtension: () => qJ,
      clearSource: () => SJ,
      decode: () => jJ,
      decodeIter: () => uJ,
      encode: () => BJ,
      encodeIter: () => PR,
      isNativeAccelerationEnabled: () => eP,
      mapsAsObjects: () => RR,
      pack: () => KJ,
      roundFloat32: () => HJ,
      unpack: () => IJ,
      unpackMultiple: () => gJ,
      useRecords: () => JR
    });
    try {
      AP = new TextDecoder
    } catch (AR) {}
    var SP = 0;
    const GP = [];
    var lP, wP, IP, gP, jP, vP = GP,
      yP = 0,
      zP = {},
      pP = 0,
      xP = 0,
      LP = [],
      HP = {
        useRecords: !1,
        mapsAsObjects: !0
      };
    class ZP {}
    const nP = new ZP;
    nP.name = "MessagePack 0xC1";
    var DP, TP, hP, aP = !1,
      YP = 2;
    try {
      new Function("")
    } catch (AR) {
      YP = 1 / 0
    }
    class iP {
      constructor(PP) {
        PP && (!1 === PP.useRecords && void 0 === PP.mapsAsObjects && (PP.mapsAsObjects = !0), PP.sequential && !1 !== PP.trusted && (PP.trusted = !0, PP.structures || 0 == PP.useRecords || (PP.structures = [], PP.maxSharedStructures || (PP.maxSharedStructures = 0))), PP.structures ? PP.structures.sharedLength = PP.structures.length : PP.getStructures && ((PP.structures = []).uninitialized = !0, PP.structures.sharedLength = 0), PP.int64AsNumber && (PP.int64AsType = "number")), Object.assign(this, PP)
      }
      unpack(PP, JP) {
        if (fP) return sJ((() => (SJ(), this ? this.unpack(PP, JP) : iP.prototype.unpack.call(HP, PP, JP))));
        PP.buffer || PP.constructor !== ArrayBuffer || (PP = "undefined" !== typeof Buffer ? Buffer.from(PP) : new Uint8Array(PP)), "object" === typeof JP ? (sP = JP.end || PP.length, SP = JP.start || 0) : (SP = 0, sP = JP > -1 ? JP : PP.length), yP = 0, xP = 0, wP = null, vP = GP, IP = null, fP = PP;
        try {
          jP = PP.dataView || (PP.dataView = new DataView(PP.buffer, PP.byteOffset, PP.byteLength))
        } catch (AR) {
          if (fP = null, PP instanceof Uint8Array) throw AR;
          throw new Error("Source must be a Uint8Array or Buffer but was a " + (PP && "object" == typeof PP ? PP.constructor.name : typeof PP))
        }
        if (this instanceof iP) {
          if (zP = this, this.structures) return lP = this.structures, WP(JP);
          (!lP || lP.length > 0) && (lP = [])
        } else zP = HP, (!lP || lP.length > 0) && (lP = []);
        return WP(JP)
      }
      unpackMultiple(PP, JP) {
        let RP, AP = 0;
        try {
          aP = !0;
          let fP = PP.length,
            sP = this ? this.unpack(PP, fP) : wJ.unpack(PP, fP);
          if (!JP) {
            for (RP = [sP]; SP < fP;) AP = SP, RP.push(WP());
            return RP
          }
          if (!1 === JP(sP, AP, SP)) return;
          for (; SP < fP;)
            if (AP = SP, !1 === JP(WP(), AP, SP)) return
        } catch (AR) {
          throw AR.lastPosition = AP, AR.values = RP, AR
        } finally {
          aP = !1, SJ()
        }
      }
      _mergeStructures(PP, JP) {
        TP && (PP = TP.call(this, PP)), PP = PP || [], Object.isFrozen(PP) && (PP = PP.map((PP => PP.slice(0))));
        for (let RP = 0, AP = PP.length; RP < AP; RP++) {
          let JP = PP[RP];
          JP && (JP.isShared = !0, RP >= 32 && (JP.highByte = RP - 32 >> 5))
        }
        PP.sharedLength = PP.length;
        for (let RP in JP || [])
          if (RP >= 0) {
            let AP = PP[RP],
              fP = JP[RP];
            fP && (AP && ((PP.restoreStructures || (PP.restoreStructures = []))[RP] = AP), PP[RP] = fP)
          } return this.structures = PP
      }
      decode(PP, JP) {
        return this.unpack(PP, JP)
      }
    }

    function WP(PP) {
      try {
        if (!zP.trusted && !aP) {
          let PP = lP.sharedLength || 0;
          PP < lP.length && (lP.length = PP)
        }
        let JP;
        if (zP.randomAccessStructure && fP[SP] < 64 && fP[SP] >= 32 && DP ? (JP = DP(fP, SP, sP, zP), fP = null, PP && PP.lazy || !JP || (JP = JP.toJSON()), SP = sP) : JP = OP(), IP && (SP = IP.postBundlePosition, IP = null), aP && (lP.restoreStructures = null), SP == sP) lP && lP.restoreStructures && mP(), lP = null, fP = null, gP && (gP = null);
        else {
          if (SP > sP) throw new Error("Unexpected end of MessagePack data");
          if (!aP) {
            let PP;
            try {
              PP = JSON.stringify(JP, ((PP, JP) => "bigint" === typeof JP ? `${JP}n` : JP)).slice(0, 100)
            } catch (AR) {
              PP = "(JSON view not available " + AR + ")"
            }
            throw new Error("Data read, but end of buffer not reached " + PP)
          }
        }
        return JP
      } catch (AR) {
        throw lP && lP.restoreStructures && mP(), SJ(), (AR instanceof RangeError || AR.message.startsWith("Unexpected end of buffer") || SP > sP) && (AR.incomplete = !0), AR
      }
    }

    function mP() {
      for (let PP in lP.restoreStructures) lP[PP] = lP.restoreStructures[PP];
      lP.restoreStructures = null
    }

    function OP() {
      let PP = fP[SP++];
      if (PP < 160) {
        if (PP < 128) {
          if (PP < 64) return PP;
          {
            let JP = lP[63 & PP] || zP.getStructures && NP()[63 & PP];
            return JP ? (JP.read || (JP.read = XP(JP, 63 & PP)), JP.read()) : PP
          }
        }
        if (PP < 144) {
          if (PP -= 128, zP.mapsAsObjects) {
            let JP = {};
            for (let RP = 0; RP < PP; RP++) {
              let PP = EP();
              "__proto__" === PP && (PP = "__proto_"), JP[PP] = OP()
            }
            return JP
          } {
            let JP = new Map;
            for (let RP = 0; RP < PP; RP++) JP.set(OP(), OP());
            return JP
          }
        } {
          PP -= 144;
          let JP = new Array(PP);
          for (let RP = 0; RP < PP; RP++) JP[RP] = OP();
          return zP.freezeData ? Object.freeze(JP) : JP
        }
      }
      if (PP < 192) {
        let JP = PP - 160;
        if (xP >= SP) return wP.slice(SP - pP, (SP += JP) - pP);
        if (0 == xP && sP < 140) {
          let PP = JP < 16 ? MP(JP) : CP(JP);
          if (null != PP) return PP
        }
        return cP(JP)
      } {
        let JP;
        switch (PP) {
          case 192:
            return null;
          case 193:
            return IP ? (JP = OP(), JP > 0 ? IP[1].slice(IP.position1, IP.position1 += JP) : IP[0].slice(IP.position0, IP.position0 -= JP)) : nP;
          case 194:
            return !1;
          case 195:
            return !0;
          case 196:
            if (JP = fP[SP++], void 0 === JP) throw new Error("Unexpected end of buffer");
            return tP(JP);
          case 197:
            return JP = jP.getUint16(SP), SP += 2, tP(JP);
          case 198:
            return JP = jP.getUint32(SP), SP += 4, tP(JP);
          case 199:
            return bP(fP[SP++]);
          case 200:
            return JP = jP.getUint16(SP), SP += 2, bP(JP);
          case 201:
            return JP = jP.getUint32(SP), SP += 4, bP(JP);
          case 202:
            if (JP = jP.getFloat32(SP), zP.useFloat32 > 2) {
              let PP = GJ[(127 & fP[SP]) << 1 | fP[SP + 1] >> 7];
              return SP += 4, (PP * JP + (JP > 0 ? .5 : -.5) | 0) / PP
            }
            return SP += 4, JP;
          case 203:
            return JP = jP.getFloat64(SP), SP += 8, JP;
          case 204:
            return fP[SP++];
          case 205:
            return JP = jP.getUint16(SP), SP += 2, JP;
          case 206:
            return JP = jP.getUint32(SP), SP += 4, JP;
          case 207:
            return "number" === zP.int64AsType ? (JP = 4294967296 * jP.getUint32(SP), JP += jP.getUint32(SP + 4)) : "string" === zP.int64AsType ? JP = jP.getBigUint64(SP).toString() : "auto" === zP.int64AsType ? (JP = jP.getBigUint64(SP), JP <= BigInt(2) << BigInt(52) && (JP = Number(JP))) : JP = jP.getBigUint64(SP), SP += 8, JP;
          case 208:
            return jP.getInt8(SP++);
          case 209:
            return JP = jP.getInt16(SP), SP += 2, JP;
          case 210:
            return JP = jP.getInt32(SP), SP += 4, JP;
          case 211:
            return "number" === zP.int64AsType ? (JP = 4294967296 * jP.getInt32(SP), JP += jP.getUint32(SP + 4)) : "string" === zP.int64AsType ? JP = jP.getBigInt64(SP).toString() : "auto" === zP.int64AsType ? (JP = jP.getBigInt64(SP), JP >= BigInt(-2) << BigInt(52) && JP <= BigInt(2) << BigInt(52) && (JP = Number(JP))) : JP = jP.getBigInt64(SP), SP += 8, JP;
          case 212:
            if (JP = fP[SP++], 114 == JP) return PJ(63 & fP[SP++]);
            {
              let PP = LP[JP];
              if (PP) return PP.read ? (SP++, PP.read(OP())) : PP.noBuffer ? (SP++, PP()) : PP(fP.subarray(SP, ++SP));
              throw new Error("Unknown extension " + JP)
            }
          case 213:
            return JP = fP[SP], 114 == JP ? (SP++, PJ(63 & fP[SP++], fP[SP++])) : bP(2);
          case 214:
            return bP(4);
          case 215:
            return bP(8);
          case 216:
            return bP(16);
          case 217:
            return JP = fP[SP++], xP >= SP ? wP.slice(SP - pP, (SP += JP) - pP) : FP(JP);
          case 218:
            return JP = jP.getUint16(SP), xP >= (SP += 2) ? wP.slice(SP - pP, (SP += JP) - pP) : kP(JP);
          case 219:
            return JP = jP.getUint32(SP), xP >= (SP += 4) ? wP.slice(SP - pP, (SP += JP) - pP) : qP(JP);
          case 220:
            return JP = jP.getUint16(SP), SP += 2, KP(JP);
          case 221:
            return JP = jP.getUint32(SP), SP += 4, KP(JP);
          case 222:
            return JP = jP.getUint16(SP), SP += 2, BP(JP);
          case 223:
            return JP = jP.getUint32(SP), SP += 4, BP(JP);
          default:
            if (PP >= 224) return PP - 256;
            if (void 0 === PP) {
              let PP = new Error("Unexpected end of MessagePack data");
              throw PP.incomplete = !0, PP
            }
            throw new Error("Unknown MessagePack token " + PP)
        }
      }
    }
    const rP = /^[a-zA-Z_$][a-zA-Z\d_$]*$/;

    function XP(PP, JP) {
      function RP() {
        if (RP.count++ > YP) {
          let RP = PP.read = new Function("r", "return function(){return " + (zP.freezeData ? "Object.freeze" : "") + "({" + PP.map((PP => "__proto__" === PP ? "__proto_:r()" : rP.test(PP) ? PP + ":r()" : "[" + JSON.stringify(PP) + "]:r()")).join(",") + "})}")(OP);
          return 0 === PP.highByte && (PP.read = oP(JP, PP.read)), RP()
        }
        let AP = {};
        for (let JP = 0, RP = PP.length; JP < RP; JP++) {
          let RP = PP[JP];
          "__proto__" === RP && (RP = "__proto_"), AP[RP] = OP()
        }
        return zP.freezeData ? Object.freeze(AP) : AP
      }
      return RP.count = 0, 0 === PP.highByte ? oP(JP, RP) : RP
    }
    const oP = (PP, JP) => function() {
      let RP = fP[SP++];
      if (0 === RP) return JP();
      let AP = PP < 32 ? -(PP + (RP << 5)) : PP + (RP << 5),
        sP = lP[AP] || NP()[AP];
      if (!sP) throw new Error("Record id is not defined for " + AP);
      return sP.read || (sP.read = XP(sP, PP)), sP.read()
    };

    function NP() {
      let PP = sJ((() => (fP = null, zP.getStructures())));
      return lP = zP._mergeStructures(PP, lP)
    }
    var cP = dP,
      FP = dP,
      kP = dP,
      qP = dP;
    let eP = !1;

    function dP(PP) {
      let JP;
      if (PP < 16 && (JP = MP(PP))) return JP;
      if (PP > 64 && AP) return AP.decode(fP.subarray(SP, SP += PP));
      const RP = SP + PP,
        sP = [];
      for (JP = ""; SP < RP;) {
        const PP = fP[SP++];
        if (0 === (128 & PP)) sP.push(PP);
        else if (192 === (224 & PP)) {
          const JP = 63 & fP[SP++];
          sP.push((31 & PP) << 6 | JP)
        } else if (224 === (240 & PP)) {
          const JP = 63 & fP[SP++],
            RP = 63 & fP[SP++];
          sP.push((31 & PP) << 12 | JP << 6 | RP)
        } else if (240 === (248 & PP)) {
          let JP = (7 & PP) << 18 | (63 & fP[SP++]) << 12 | (63 & fP[SP++]) << 6 | 63 & fP[SP++];
          JP > 65535 && (JP -= 65536, sP.push(JP >>> 10 & 1023 | 55296), JP = 56320 | 1023 & JP), sP.push(JP)
        } else sP.push(PP);
        sP.length >= 4096 && (JP += QP.apply(String, sP), sP.length = 0)
      }
      return sP.length > 0 && (JP += QP.apply(String, sP)), JP
    }

    function KP(PP) {
      let JP = new Array(PP);
      for (let RP = 0; RP < PP; RP++) JP[RP] = OP();
      return zP.freezeData ? Object.freeze(JP) : JP
    }

    function BP(PP) {
      if (zP.mapsAsObjects) {
        let JP = {};
        for (let RP = 0; RP < PP; RP++) {
          let PP = EP();
          "__proto__" === PP && (PP = "__proto_"), JP[PP] = OP()
        }
        return JP
      } {
        let JP = new Map;
        for (let RP = 0; RP < PP; RP++) JP.set(OP(), OP());
        return JP
      }
    }
    var QP = String.fromCharCode;

    function CP(PP) {
      let JP = SP,
        RP = new Array(PP);
      for (let AP = 0; AP < PP; AP++) {
        const PP = fP[SP++];
        if ((128 & PP) > 0) return void(SP = JP);
        RP[AP] = PP
      }
      return QP.apply(String, RP)
    }

    function MP(PP) {
      if (PP < 4) {
        if (PP < 2) {
          if (0 === PP) return "";
          {
            let PP = fP[SP++];
            return (128 & PP) > 1 ? void(SP -= 1) : QP(PP)
          }
        } {
          let JP = fP[SP++],
            RP = fP[SP++];
          if ((128 & JP) > 0 || (128 & RP) > 0) return void(SP -= 2);
          if (PP < 3) return QP(JP, RP);
          let AP = fP[SP++];
          return (128 & AP) > 0 ? void(SP -= 3) : QP(JP, RP, AP)
        }
      } {
        let JP = fP[SP++],
          RP = fP[SP++],
          AP = fP[SP++],
          sP = fP[SP++];
        if ((128 & JP) > 0 || (128 & RP) > 0 || (128 & AP) > 0 || (128 & sP) > 0) return void(SP -= 4);
        if (PP < 6) {
          if (4 === PP) return QP(JP, RP, AP, sP);
          {
            let PP = fP[SP++];
            return (128 & PP) > 0 ? void(SP -= 5) : QP(JP, RP, AP, sP, PP)
          }
        }
        if (PP < 8) {
          let GP = fP[SP++],
            lP = fP[SP++];
          if ((128 & GP) > 0 || (128 & lP) > 0) return void(SP -= 6);
          if (PP < 7) return QP(JP, RP, AP, sP, GP, lP);
          let wP = fP[SP++];
          return (128 & wP) > 0 ? void(SP -= 7) : QP(JP, RP, AP, sP, GP, lP, wP)
        } {
          let GP = fP[SP++],
            lP = fP[SP++],
            wP = fP[SP++],
            IP = fP[SP++];
          if ((128 & GP) > 0 || (128 & lP) > 0 || (128 & wP) > 0 || (128 & IP) > 0) return void(SP -= 8);
          if (PP < 10) {
            if (8 === PP) return QP(JP, RP, AP, sP, GP, lP, wP, IP);
            {
              let PP = fP[SP++];
              return (128 & PP) > 0 ? void(SP -= 9) : QP(JP, RP, AP, sP, GP, lP, wP, IP, PP)
            }
          }
          if (PP < 12) {
            let gP = fP[SP++],
              jP = fP[SP++];
            if ((128 & gP) > 0 || (128 & jP) > 0) return void(SP -= 10);
            if (PP < 11) return QP(JP, RP, AP, sP, GP, lP, wP, IP, gP, jP);
            let vP = fP[SP++];
            return (128 & vP) > 0 ? void(SP -= 11) : QP(JP, RP, AP, sP, GP, lP, wP, IP, gP, jP, vP)
          } {
            let gP = fP[SP++],
              jP = fP[SP++],
              vP = fP[SP++],
              yP = fP[SP++];
            if ((128 & gP) > 0 || (128 & jP) > 0 || (128 & vP) > 0 || (128 & yP) > 0) return void(SP -= 12);
            if (PP < 14) {
              if (12 === PP) return QP(JP, RP, AP, sP, GP, lP, wP, IP, gP, jP, vP, yP);
              {
                let PP = fP[SP++];
                return (128 & PP) > 0 ? void(SP -= 13) : QP(JP, RP, AP, sP, GP, lP, wP, IP, gP, jP, vP, yP, PP)
              }
            } {
              let zP = fP[SP++],
                pP = fP[SP++];
              if ((128 & zP) > 0 || (128 & pP) > 0) return void(SP -= 14);
              if (PP < 15) return QP(JP, RP, AP, sP, GP, lP, wP, IP, gP, jP, vP, yP, zP, pP);
              let xP = fP[SP++];
              return (128 & xP) > 0 ? void(SP -= 15) : QP(JP, RP, AP, sP, GP, lP, wP, IP, gP, jP, vP, yP, zP, pP, xP)
            }
          }
        }
      }
    }

    function UP() {
      let PP, JP = fP[SP++];
      if (JP < 192) PP = JP - 160;
      else switch (JP) {
        case 217:
          PP = fP[SP++];
          break;
        case 218:
          PP = jP.getUint16(SP), SP += 2;
          break;
        case 219:
          PP = jP.getUint32(SP), SP += 4;
          break;
        default:
          throw new Error("Expected string")
      }
      return dP(PP)
    }

    function tP(PP) {
      return zP.copyBuffers ? Uint8Array.prototype.slice.call(fP, SP, SP += PP) : fP.subarray(SP, SP += PP)
    }

    function bP(PP) {
      let JP = fP[SP++];
      if (LP[JP]) {
        let RP;
        return LP[JP](fP.subarray(SP, RP = SP += PP), (PP => {
          SP = PP;
          try {
            return OP()
          } finally {
            SP = RP
          }
        }))
      }
      throw new Error("Unknown extension type " + JP)
    }
    var VP = new Array(4096);

    function EP() {
      let PP = fP[SP++];
      if (!(PP >= 160 && PP < 192)) return SP--, uP(OP());
      if (PP -= 160, xP >= SP) return wP.slice(SP - pP, (SP += PP) - pP);
      if (!(0 == xP && sP < 180)) return cP(PP);
      let JP, RP = 4095 & (PP << 5 ^ (PP > 1 ? jP.getUint16(SP) : PP > 0 ? fP[SP] : 0)),
        AP = VP[RP],
        GP = SP,
        lP = SP + PP - 3,
        IP = 0;
      if (AP && AP.bytes == PP) {
        for (; GP < lP;) {
          if (JP = jP.getUint32(GP), JP != AP[IP++]) {
            GP = 1879048192;
            break
          }
          GP += 4
        }
        for (lP += 3; GP < lP;)
          if (JP = fP[GP++], JP != AP[IP++]) {
            GP = 1879048192;
            break
          } if (GP === lP) return SP = GP, AP.string;
        lP -= 3, GP = SP
      }
      for (AP = [], VP[RP] = AP, AP.bytes = PP; GP < lP;) JP = jP.getUint32(GP), AP.push(JP), GP += 4;
      for (lP += 3; GP < lP;) JP = fP[GP++], AP.push(JP);
      let gP = PP < 16 ? MP(PP) : CP(PP);
      return AP.string = null != gP ? gP : cP(PP)
    }

    function uP(PP) {
      if ("string" === typeof PP) return PP;
      if ("number" === typeof PP || "boolean" === typeof PP || "bigint" === typeof PP) return PP.toString();
      if (null == PP) return PP + "";
      if (zP.allowArraysInMapKeys && Array.isArray(PP) && PP.flat().every((PP => ["string", "number", "boolean", "bigint"].includes(typeof PP)))) return PP.flat().toString();
      throw new Error("Invalid property type for record: " + typeof PP)
    }
    const PJ = (PP, JP) => {
      let RP = OP().map(uP),
        AP = PP;
      void 0 !== JP && (PP = PP < 32 ? -((JP << 5) + PP) : (JP << 5) + PP, RP.highByte = JP);
      let fP = lP[PP];
      return fP && (fP.isShared || aP) && ((lP.restoreStructures || (lP.restoreStructures = []))[PP] = fP), lP[PP] = RP, RP.read = XP(RP, AP), RP.read()
    };
    LP[0] = () => {}, LP[0].noBuffer = !0, LP[66] = PP => {
      let JP = PP.length,
        RP = BigInt(128 & PP[0] ? PP[0] - 256 : PP[0]);
      for (let AP = 1; AP < JP; AP++) RP <<= BigInt(8), RP += BigInt(PP[AP]);
      return RP
    };
    let JJ = {
      Error: Error,
      TypeError: TypeError,
      ReferenceError: ReferenceError
    };
    LP[101] = () => {
      let PP = OP();
      return (JJ[PP[0]] || Error)(PP[1], {
        cause: PP[2]
      })
    }, LP[105] = PP => {
      if (!1 === zP.structuredClone) throw new Error("Structured clone extension is disabled");
      let JP = jP.getUint32(SP - 4);
      gP || (gP = new Map);
      let RP, AP = fP[SP];
      RP = AP >= 144 && AP < 160 || 220 == AP || 221 == AP ? [] : {};
      let sP = {
        target: RP
      };
      gP.set(JP, sP);
      let GP = OP();
      return sP.used ? Object.assign(RP, GP) : (sP.target = GP, GP)
    }, LP[112] = PP => {
      if (!1 === zP.structuredClone) throw new Error("Structured clone extension is disabled");
      let JP = jP.getUint32(SP - 4),
        RP = gP.get(JP);
      return RP.used = !0, RP.target
    }, LP[115] = () => new Set(OP());
    const RJ = ["Int8", "Uint8", "Uint8Clamped", "Int16", "Uint16", "Int32", "Uint32", "Float32", "Float64", "BigInt64", "BigUint64"].map((PP => PP + "Array"));
    let AJ = "object" === typeof globalThis ? globalThis : window;
    LP[116] = PP => {
      let JP = PP[0],
        RP = RJ[JP];
      if (!RP) {
        if (16 === JP) {
          let JP = new ArrayBuffer(PP.length - 1);
          return new Uint8Array(JP).set(PP.subarray(1)), JP
        }
        throw new Error("Could not find typed array for code " + JP)
      }
      return new AJ[RP](Uint8Array.prototype.slice.call(PP, 1).buffer)
    }, LP[120] = () => {
      let PP = OP();
      return new RegExp(PP[0], PP[1])
    };
    const fJ = [];

    function sJ(PP) {
      hP && hP();
      let JP = sP,
        RP = SP,
        AP = yP,
        GP = pP,
        LP = xP,
        HP = wP,
        ZP = vP,
        nP = gP,
        DP = IP,
        TP = new Uint8Array(fP.slice(0, sP)),
        YP = lP,
        iP = lP.slice(0, lP.length),
        WP = zP,
        mP = aP,
        OP = PP();
      return sP = JP, SP = RP, yP = AP, pP = GP, xP = LP, wP = HP, vP = ZP, gP = nP, IP = DP, fP = TP, aP = mP, (lP = YP).splice(0, lP.length, ...iP), zP = WP, jP = new DataView(fP.buffer, fP.byteOffset, fP.byteLength), OP
    }

    function SJ() {
      fP = null, gP = null, lP = null
    }
    LP[98] = PP => {
      let JP = (PP[0] << 24) + (PP[1] << 16) + (PP[2] << 8) + PP[3],
        RP = SP;
      return SP += JP - PP.length, IP = fJ, (IP = [UP(), UP()]).position0 = 0, IP.position1 = 0, IP.postBundlePosition = SP, SP = RP, OP()
    }, LP[255] = PP => 4 == PP.length ? new Date(1e3 * (16777216 * PP[0] + (PP[1] << 16) + (PP[2] << 8) + PP[3])) : 8 == PP.length ? new Date(((PP[0] << 22) + (PP[1] << 14) + (PP[2] << 6) + (PP[3] >> 2)) / 1e6 + 1e3 * (4294967296 * (3 & PP[3]) + 16777216 * PP[4] + (PP[5] << 16) + (PP[6] << 8) + PP[7])) : 12 == PP.length ? new Date(((PP[0] << 24) + (PP[1] << 16) + (PP[2] << 8) + PP[3]) / 1e6 + 1e3 * ((128 & PP[4] ? -281474976710656 : 0) + 1099511627776 * PP[6] + 4294967296 * PP[7] + 16777216 * PP[8] + (PP[9] << 16) + (PP[10] << 8) + PP[11])) : new Date("invalid");
    const GJ = new Array(147);
    for (let fR = 0; fR < 256; fR++) GJ[fR] = +("1e" + Math.floor(45.15 - .30103 * fR));
    const lJ = iP;
    var wJ = new iP({
      useRecords: !1
    });
    const IJ = wJ.unpack,
      gJ = wJ.unpackMultiple,
      jJ = wJ.unpack,
      vJ = {
        NEVER: 0,
        ALWAYS: 1,
        DECIMAL_ROUND: 3,
        DECIMAL_FIT: 4
      };
    let yJ, zJ, pJ, xJ = new Float32Array(1),
      LJ = new Uint8Array(xJ.buffer, 0, 4);

    function HJ(PP) {
      xJ[0] = PP;
      let JP = GJ[(127 & LJ[3]) << 1 | LJ[2] >> 7];
      return (JP * PP + (PP > 0 ? .5 : -.5) | 0) / JP
    }
    try {
      yJ = new TextEncoder
    } catch (AR) {}
    const ZJ = "undefined" !== typeof Buffer,
      nJ = ZJ ? function(PP) {
        return Buffer.allocUnsafeSlow(PP)
      } : Uint8Array,
      DJ = ZJ ? Buffer : Uint8Array,
      TJ = ZJ ? 4294967296 : 2144337920;
    let hJ, aJ, YJ, iJ, WJ, mJ = 0,
      OJ = null;
    const rJ = /[\u0080-\uFFFF]/,
      XJ = Symbol("record-id");
    class oJ extends iP {
      constructor(PP) {
        let JP, RP, AP, fP;
        super(PP), this.offset = 0;
        let sP = DJ.prototype.utf8Write ? function(PP, JP) {
            return hJ.utf8Write(PP, JP, hJ.byteLength - JP)
          } : !(!yJ || !yJ.encodeInto) && function(PP, JP) {
            return yJ.encodeInto(PP, hJ.subarray(JP)).written
          },
          SP = this;
        PP || (PP = {});
        let GP = PP && PP.sequential,
          lP = PP.structures || PP.saveStructures,
          wP = PP.maxSharedStructures;
        if (null == wP && (wP = lP ? 32 : 0), wP > 8160) throw new Error("Maximum maxSharedStructure is 8160");
        PP.structuredClone && void 0 == PP.moreTypes && (this.moreTypes = !0);
        let IP = PP.maxOwnStructures;
        null == IP && (IP = lP ? 32 : 64), this.structures || 0 == PP.useRecords || (this.structures = []);
        let gP = wP > 32 || IP + wP > 64,
          jP = wP + 64,
          vP = wP + IP + 64;
        if (vP > 8256) throw new Error("Maximum maxSharedStructure + maxOwnStructure is 8192");
        let yP = [],
          zP = 0,
          pP = 0;
        this.pack = this.encode = function(PP, sP) {
          if (hJ || (hJ = new nJ(8192), YJ = hJ.dataView || (hJ.dataView = new DataView(hJ.buffer, 0, 8192)), mJ = 0), iJ = hJ.length - 10, iJ - mJ < 2048 ? (hJ = new nJ(hJ.length), YJ = hJ.dataView || (hJ.dataView = new DataView(hJ.buffer, 0, hJ.length)), iJ = hJ.length - 10, mJ = 0) : mJ = mJ + 7 & 2147483640, JP = mJ, sP & EJ && (mJ += 255 & sP), fP = SP.structuredClone ? new Map : null, SP.bundleStrings && "string" !== typeof PP ? (OJ = [], OJ.size = 1 / 0) : OJ = null, AP = SP.structures, AP) {
            AP.uninitialized && (AP = SP._mergeStructures(SP.getStructures()));
            let PP = AP.sharedLength || 0;
            if (PP > wP) throw new Error("Shared structures is larger than maximum shared structures, try increasing maxSharedStructures to " + AP.sharedLength);
            if (!AP.transitions) {
              AP.transitions = Object.create(null);
              for (let JP = 0; JP < PP; JP++) {
                let PP = AP[JP];
                if (!PP) continue;
                let RP, fP = AP.transitions;
                for (let JP = 0, AP = PP.length; JP < AP; JP++) {
                  let AP = PP[JP];
                  RP = fP[AP], RP || (RP = fP[AP] = Object.create(null)), fP = RP
                }
                fP[XJ] = JP + 64
              }
              this.lastNamedStructuresLength = PP
            }
            GP || (AP.nextId = PP + 64)
          }
          let lP;
          RP && (RP = !1);
          try {
            SP.randomAccessStructure && PP && PP.constructor && PP.constructor === Object ? iP(PP) : HP(PP);
            let RP = OJ;
            if (OJ && kJ(JP, HP, 0), fP && fP.idsToInsert) {
              let PP = fP.idsToInsert.sort(((PP, JP) => PP.offset > JP.offset ? 1 : -1)),
                AP = PP.length,
                sP = -1;
              for (; RP && AP > 0;) {
                let fP = PP[--AP].offset + JP;
                fP < RP.stringsPosition + JP && -1 === sP && (sP = 0), fP > RP.position + JP ? sP >= 0 && (sP += 6) : (sP >= 0 && (YJ.setUint32(RP.position + JP, YJ.getUint32(RP.position + JP) + sP), sP = -1), RP = RP.previous, AP++)
              }
              sP >= 0 && RP && YJ.setUint32(RP.position + JP, YJ.getUint32(RP.position + JP) + sP), mJ += 6 * PP.length, mJ > iJ && hP(mJ), SP.offset = mJ;
              let GP = function(PP, JP) {
                let RP, AP = 6 * JP.length,
                  fP = PP.length - AP;
                for (; RP = JP.pop();) {
                  let JP = RP.offset,
                    sP = RP.id;
                  PP.copyWithin(JP + AP, JP, fP), AP -= 6;
                  let SP = JP + AP;
                  PP[SP++] = 214, PP[SP++] = 105, PP[SP++] = sP >> 24, PP[SP++] = sP >> 16 & 255, PP[SP++] = sP >> 8 & 255, PP[SP++] = 255 & sP, fP = JP
                }
                return PP
              }(hJ.subarray(JP, mJ), PP);
              return fP = null, GP
            }
            return SP.offset = mJ, sP & bJ ? (hJ.start = JP, hJ.end = mJ, hJ) : hJ.subarray(JP, mJ)
          } catch (AR) {
            throw lP = AR, AR
          } finally {
            if (AP && (xP(), RP && SP.saveStructures)) {
              let RP = AP.sharedLength || 0,
                fP = hJ.subarray(JP, mJ),
                GP = eJ(AP, SP);
              if (!lP) return !1 === SP.saveStructures(GP, GP.isCompatible) ? SP.pack(PP, sP) : (SP.lastNamedStructuresLength = RP, hJ.length > 1073741824 && (hJ = null), fP)
            }
            hJ.length > 1073741824 && (hJ = null), sP & VJ && (mJ = JP)
          }
        };
        const xP = () => {
            pP < 10 && pP++;
            let PP = AP.sharedLength || 0;
            if (AP.length > PP && !GP && (AP.length = PP), zP > 1e4) AP.transitions = null, pP = 0, zP = 0, yP.length > 0 && (yP = []);
            else if (yP.length > 0 && !GP) {
              for (let PP = 0, JP = yP.length; PP < JP; PP++) yP[PP][XJ] = 0;
              yP = []
            }
          },
          LP = PP => {
            var JP = PP.length;
            JP < 16 ? hJ[mJ++] = 144 | JP : JP < 65536 ? (hJ[mJ++] = 220, hJ[mJ++] = JP >> 8, hJ[mJ++] = 255 & JP) : (hJ[mJ++] = 221, YJ.setUint32(mJ, JP), mJ += 4);
            for (let RP = 0; RP < JP; RP++) HP(PP[RP])
          },
          HP = PP => {
            mJ > iJ && (hJ = hP(mJ));
            var RP, AP = typeof PP;
            if ("string" === AP) {
              let AP, fP = PP.length;
              if (OJ && fP >= 4 && fP < 4096) {
                if ((OJ.size += fP) > 21760) {
                  let PP, RP, AP = (OJ[0] ? 3 * OJ[0].length + OJ[1].length : 0) + 10;
                  mJ + AP > iJ && (hJ = hP(mJ + AP)), OJ.position ? (RP = OJ, hJ[mJ] = 200, mJ += 3, hJ[mJ++] = 98, PP = mJ - JP, mJ += 4, kJ(JP, HP, 0), YJ.setUint16(PP + JP - 3, mJ - JP - PP)) : (hJ[mJ++] = 214, hJ[mJ++] = 98, PP = mJ - JP, mJ += 4), OJ = ["", ""], OJ.previous = RP, OJ.size = 0, OJ.position = PP
                }
                let RP = rJ.test(PP);
                return OJ[RP ? 0 : 1] += PP, hJ[mJ++] = 193, void HP(RP ? -fP : fP)
              }
              AP = fP < 32 ? 1 : fP < 256 ? 2 : fP < 65536 ? 3 : 5;
              let SP = 3 * fP;
              if (mJ + SP > iJ && (hJ = hP(mJ + SP)), fP < 64 || !sP) {
                let JP, sP, SP, GP = mJ + AP;
                for (JP = 0; JP < fP; JP++) sP = PP.charCodeAt(JP), sP < 128 ? hJ[GP++] = sP : sP < 2048 ? (hJ[GP++] = sP >> 6 | 192, hJ[GP++] = 63 & sP | 128) : 55296 === (64512 & sP) && 56320 === (64512 & (SP = PP.charCodeAt(JP + 1))) ? (sP = 65536 + ((1023 & sP) << 10) + (1023 & SP), JP++, hJ[GP++] = sP >> 18 | 240, hJ[GP++] = sP >> 12 & 63 | 128, hJ[GP++] = sP >> 6 & 63 | 128, hJ[GP++] = 63 & sP | 128) : (hJ[GP++] = sP >> 12 | 224, hJ[GP++] = sP >> 6 & 63 | 128, hJ[GP++] = 63 & sP | 128);
                RP = GP - mJ - AP
              } else RP = sP(PP, mJ + AP);
              RP < 32 ? hJ[mJ++] = 160 | RP : RP < 256 ? (AP < 2 && hJ.copyWithin(mJ + 2, mJ + 1, mJ + 1 + RP), hJ[mJ++] = 217, hJ[mJ++] = RP) : RP < 65536 ? (AP < 3 && hJ.copyWithin(mJ + 3, mJ + 2, mJ + 2 + RP), hJ[mJ++] = 218, hJ[mJ++] = RP >> 8, hJ[mJ++] = 255 & RP) : (AP < 5 && hJ.copyWithin(mJ + 5, mJ + 3, mJ + 3 + RP), hJ[mJ++] = 219, YJ.setUint32(mJ, RP), mJ += 4), mJ += RP
            } else if ("number" === AP)
              if (PP >>> 0 === PP) PP < 32 || PP < 128 && !1 === this.useRecords || PP < 64 && !this.randomAccessStructure ? hJ[mJ++] = PP : PP < 256 ? (hJ[mJ++] = 204, hJ[mJ++] = PP) : PP < 65536 ? (hJ[mJ++] = 205, hJ[mJ++] = PP >> 8, hJ[mJ++] = 255 & PP) : (hJ[mJ++] = 206, YJ.setUint32(mJ, PP), mJ += 4);
              else if ((PP | 0) === PP) PP >= -32 ? hJ[mJ++] = 256 + PP : PP >= -128 ? (hJ[mJ++] = 208, hJ[mJ++] = PP + 256) : PP >= -32768 ? (hJ[mJ++] = 209, YJ.setInt16(mJ, PP), mJ += 2) : (hJ[mJ++] = 210, YJ.setInt32(mJ, PP), mJ += 4);
            else {
              let JP;
              if ((JP = this.useFloat32) > 0 && PP < 4294967296 && PP >= -2147483648) {
                let RP;
                if (hJ[mJ++] = 202, YJ.setFloat32(mJ, PP), JP < 4 || ((RP = PP * GJ[(127 & hJ[mJ]) << 1 | hJ[mJ + 1] >> 7]) | 0) === RP) return void(mJ += 4);
                mJ--
              }
              hJ[mJ++] = 203, YJ.setFloat64(mJ, PP), mJ += 8
            } else if ("object" === AP || "function" === AP)
              if (PP) {
                if (fP) {
                  let RP = fP.get(PP);
                  if (RP) {
                    if (!RP.id) {
                      let PP = fP.idsToInsert || (fP.idsToInsert = []);
                      RP.id = PP.push(RP)
                    }
                    return hJ[mJ++] = 214, hJ[mJ++] = 112, YJ.setUint32(mJ, RP.id), void(mJ += 4)
                  }
                  fP.set(PP, {
                    offset: mJ - JP
                  })
                }
                let sP = PP.constructor;
                if (sP === Object) TP(PP);
                else if (sP === Array) LP(PP);
                else if (sP === Map)
                  if (this.mapAsEmptyObject) hJ[mJ++] = 128;
                  else {
                    (RP = PP.size) < 16 ? hJ[mJ++] = 128 | RP : RP < 65536 ? (hJ[mJ++] = 222, hJ[mJ++] = RP >> 8, hJ[mJ++] = 255 & RP) : (hJ[mJ++] = 223, YJ.setUint32(mJ, RP), mJ += 4);
                    for (let [JP, RP] of PP) HP(JP), HP(RP)
                  }
                else {
                  for (let JP = 0, RP = zJ.length; JP < RP; JP++) {
                    if (PP instanceof pJ[JP]) {
                      let RP = zJ[JP];
                      if (RP.write) {
                        RP.type && (hJ[mJ++] = 212, hJ[mJ++] = RP.type, hJ[mJ++] = 0);
                        let JP = RP.write.call(this, PP);
                        return void(JP === PP ? Array.isArray(PP) ? LP(PP) : TP(PP) : HP(JP))
                      }
                      let AP, fP = hJ,
                        sP = YJ,
                        SP = mJ;
                      hJ = null;
                      try {
                        AP = RP.pack.call(this, PP, (PP => (hJ = fP, fP = null, mJ += PP, mJ > iJ && hP(mJ), {
                          target: hJ,
                          targetView: YJ,
                          position: mJ - PP
                        })), HP)
                      } finally {
                        fP && (hJ = fP, YJ = sP, mJ = SP, iJ = hJ.length - 10)
                      }
                      return void(AP && (AP.length + mJ > iJ && hP(AP.length + mJ), mJ = FJ(AP, hJ, mJ, RP.type)))
                    }
                  }
                  if (Array.isArray(PP)) LP(PP);
                  else {
                    if (PP.toJSON) {
                      const JP = PP.toJSON();
                      if (JP !== PP) return HP(JP)
                    }
                    if ("function" === AP) return HP(this.writeFunction && this.writeFunction(PP));
                    TP(PP)
                  }
                }
              } else hJ[mJ++] = 192;
            else if ("boolean" === AP) hJ[mJ++] = PP ? 195 : 194;
            else if ("bigint" === AP) {
              if (PP < BigInt(1) << BigInt(63) && PP >= -(BigInt(1) << BigInt(63))) hJ[mJ++] = 211, YJ.setBigInt64(mJ, PP);
              else if (PP < BigInt(1) << BigInt(64) && PP > 0) hJ[mJ++] = 207, YJ.setBigUint64(mJ, PP);
              else {
                if (!this.largeBigIntToFloat) {
                  if (this.largeBigIntToString) return HP(PP.toString());
                  if (this.useBigIntExtension && PP < BigInt(2) ** BigInt(1023) && PP > -(BigInt(2) ** BigInt(1023))) {
                    hJ[mJ++] = 199, mJ++, hJ[mJ++] = 66;
                    let JP, RP = [];
                    do {
                      let AP = PP & BigInt(255);
                      JP = (AP & BigInt(128)) === (PP < BigInt(0) ? BigInt(128) : BigInt(0)), RP.push(AP), PP >>= BigInt(8)
                    } while (PP !== BigInt(0) && PP !== BigInt(-1) || !JP);
                    hJ[mJ - 2] = RP.length;
                    for (let PP = RP.length; PP > 0;) hJ[mJ++] = Number(RP[--PP]);
                    return
                  }
                  throw new RangeError(PP + " was too large to fit in MessagePack 64-bit integer format, use useBigIntExtension, or set largeBigIntToFloat to convert to float-64, or set largeBigIntToString to convert to string")
                }
                hJ[mJ++] = 203, YJ.setFloat64(mJ, Number(PP))
              }
              mJ += 8
            } else {
              if ("undefined" !== AP) throw new Error("Unknown type: " + AP);
              this.encodeUndefinedAsNil ? hJ[mJ++] = 192 : (hJ[mJ++] = 212, hJ[mJ++] = 0, hJ[mJ++] = 0)
            }
          },
          ZP = this.variableMapSize || this.coercibleKeyAsNumber || this.skipValues ? PP => {
            let JP;
            if (this.skipValues) {
              JP = [];
              for (let RP in PP) "function" === typeof PP.hasOwnProperty && !PP.hasOwnProperty(RP) || this.skipValues.includes(PP[RP]) || JP.push(RP)
            } else JP = Object.keys(PP);
            let RP, AP = JP.length;
            if (AP < 16 ? hJ[mJ++] = 128 | AP : AP < 65536 ? (hJ[mJ++] = 222, hJ[mJ++] = AP >> 8, hJ[mJ++] = 255 & AP) : (hJ[mJ++] = 223, YJ.setUint32(mJ, AP), mJ += 4), this.coercibleKeyAsNumber)
              for (let fP = 0; fP < AP; fP++) {
                RP = JP[fP];
                let AP = Number(RP);
                HP(isNaN(AP) ? RP : AP), HP(PP[RP])
              } else
                for (let fP = 0; fP < AP; fP++) HP(RP = JP[fP]), HP(PP[RP])
          } : PP => {
            hJ[mJ++] = 222;
            let RP = mJ - JP;
            mJ += 2;
            let AP = 0;
            for (let JP in PP)("function" !== typeof PP.hasOwnProperty || PP.hasOwnProperty(JP)) && (HP(JP), HP(PP[JP]), AP++);
            if (AP > 65535) throw new Error('Object is too large to serialize with fast 16-bit map size, use the "variableMapSize" option to serialize this object');
            hJ[RP++ + JP] = AP >> 8, hJ[RP + JP] = 255 & AP
          },
          nP = !1 === this.useRecords ? ZP : PP.progressiveRecords && !gP ? PP => {
            let RP, fP, sP = AP.transitions || (AP.transitions = Object.create(null)),
              SP = mJ++ - JP;
            for (let GP in PP)
              if ("function" !== typeof PP.hasOwnProperty || PP.hasOwnProperty(GP)) {
                if (RP = sP[GP], RP) sP = RP;
                else {
                  let lP = Object.keys(PP),
                    wP = sP;
                  sP = AP.transitions;
                  let IP = 0;
                  for (let PP = 0, JP = lP.length; PP < JP; PP++) {
                    let JP = lP[PP];
                    RP = sP[JP], RP || (RP = sP[JP] = Object.create(null), IP++), sP = RP
                  }
                  SP + JP + 1 == mJ ? (mJ--, aP(sP, lP, IP)) : YP(sP, lP, SP, IP), fP = !0, sP = wP[GP]
                }
                HP(PP[GP])
              } if (!fP) {
              let RP = sP[XJ];
              RP ? hJ[SP + JP] = RP : YP(sP, Object.keys(PP), SP, 0)
            }
          } : PP => {
            let JP, RP = AP.transitions || (AP.transitions = Object.create(null)),
              fP = 0;
            for (let AP in PP)("function" !== typeof PP.hasOwnProperty || PP.hasOwnProperty(AP)) && (JP = RP[AP], JP || (JP = RP[AP] = Object.create(null), fP++), RP = JP);
            let sP = RP[XJ];
            sP ? sP >= 96 && gP ? (hJ[mJ++] = 96 + (31 & (sP -= 96)), hJ[mJ++] = sP >> 5) : hJ[mJ++] = sP : aP(RP, RP.__keys__ || Object.keys(PP), fP);
            for (let AP in PP)("function" !== typeof PP.hasOwnProperty || PP.hasOwnProperty(AP)) && HP(PP[AP])
          },
          DP = "function" == typeof this.useRecords && this.useRecords,
          TP = DP ? PP => {
            DP(PP) ? nP(PP) : ZP(PP)
          } : nP,
          hP = PP => {
            let RP;
            if (PP > 16777216) {
              if (PP - JP > TJ) throw new Error("Packed buffer would be larger than maximum buffer size");
              RP = Math.min(TJ, 4096 * Math.round(Math.max((PP - JP) * (PP > 67108864 ? 1.25 : 2), 4194304) / 4096))
            } else RP = 1 + (Math.max(PP - JP << 2, hJ.length - 1) >> 12) << 12;
            let AP = new nJ(RP);
            return YJ = AP.dataView || (AP.dataView = new DataView(AP.buffer, 0, RP)), PP = Math.min(PP, hJ.length), hJ.copy ? hJ.copy(AP, 0, JP, PP) : AP.set(hJ.slice(JP, PP)), mJ -= JP, JP = 0, iJ = AP.length - 10, hJ = AP
          },
          aP = (PP, JP, fP) => {
            let sP = AP.nextId;
            sP || (sP = 64), sP < jP && this.shouldShareStructure && !this.shouldShareStructure(JP) ? (sP = AP.nextOwnId, sP < vP || (sP = jP), AP.nextOwnId = sP + 1) : (sP >= vP && (sP = jP), AP.nextId = sP + 1);
            let SP = JP.highByte = sP >= 96 && gP ? sP - 96 >> 5 : -1;
            PP[XJ] = sP, PP.__keys__ = JP, AP[sP - 64] = JP, sP < jP ? (JP.isShared = !0, AP.sharedLength = sP - 63, RP = !0, SP >= 0 ? (hJ[mJ++] = 96 + (31 & sP), hJ[mJ++] = SP) : hJ[mJ++] = sP) : (SP >= 0 ? (hJ[mJ++] = 213, hJ[mJ++] = 114, hJ[mJ++] = 96 + (31 & sP), hJ[mJ++] = SP) : (hJ[mJ++] = 212, hJ[mJ++] = 114, hJ[mJ++] = sP), fP && (zP += pP * fP), yP.length >= IP && (yP.shift()[XJ] = 0), yP.push(PP), HP(JP))
          },
          YP = (PP, RP, AP, fP) => {
            let sP = hJ,
              SP = mJ,
              GP = iJ,
              lP = JP;
            hJ = aJ, mJ = 0, JP = 0, hJ || (aJ = hJ = new nJ(8192)), iJ = hJ.length - 10, aP(PP, RP, fP), aJ = hJ;
            let wP = mJ;
            if (hJ = sP, mJ = SP, iJ = GP, JP = lP, wP > 1) {
              let PP = mJ + wP - 1;
              PP > iJ && hP(PP);
              let RP = AP + JP;
              hJ.copyWithin(RP + wP, RP + 1, mJ), hJ.set(aJ.slice(0, wP), RP), mJ = PP
            } else hJ[AP + JP] = aJ[0]
          },
          iP = PP => {
            let fP = WJ(PP, hJ, JP, mJ, AP, hP, ((PP, JP, AP) => {
              if (AP) return RP = !0;
              mJ = JP;
              let fP = hJ;
              return HP(PP), xP(), fP !== hJ ? {
                position: mJ,
                targetView: YJ,
                target: hJ
              } : mJ
            }), this);
            if (0 === fP) return TP(PP);
            mJ = fP
          }
      }
      useBuffer(PP) {
        hJ = PP, YJ = hJ.dataView || (hJ.dataView = new DataView(hJ.buffer, hJ.byteOffset, hJ.byteLength)), mJ = 0
      }
      set position(PP) {
        mJ = PP
      }
      get position() {
        return mJ
      }
      set buffer(PP) {
        hJ = PP
      }
      get buffer() {
        return hJ
      }
      clearSharedData() {
        this.structures && (this.structures = []), this.typedStructs && (this.typedStructs = [])
      }
    }

    function NJ(PP, JP, RP, AP) {
      let fP = PP.byteLength;
      if (fP + 1 < 256) {
        var {
          target: sP,
          position: SP
        } = RP(4 + fP);
        sP[SP++] = 199, sP[SP++] = fP + 1
      } else if (fP + 1 < 65536) {
        var {
          target: sP,
          position: SP
        } = RP(5 + fP);
        sP[SP++] = 200, sP[SP++] = fP + 1 >> 8, sP[SP++] = fP + 1 & 255
      } else {
        var {
          target: sP,
          position: SP,
          targetView: GP
        } = RP(7 + fP);
        sP[SP++] = 201, GP.setUint32(SP, fP + 1), SP += 4
      }
      sP[SP++] = 116, sP[SP++] = JP, PP.buffer || (PP = new Uint8Array(PP)), sP.set(new Uint8Array(PP.buffer, PP.byteOffset, PP.byteLength), SP)
    }

    function cJ(PP, JP) {
      let RP = PP.byteLength;
      var AP, fP;
      if (RP < 256) {
        var {
          target: AP,
          position: fP
        } = JP(RP + 2);
        AP[fP++] = 196, AP[fP++] = RP
      } else if (RP < 65536) {
        var {
          target: AP,
          position: fP
        } = JP(RP + 3);
        AP[fP++] = 197, AP[fP++] = RP >> 8, AP[fP++] = 255 & RP
      } else {
        var {
          target: AP,
          position: fP,
          targetView: sP
        } = JP(RP + 5);
        AP[fP++] = 198, sP.setUint32(fP, RP), fP += 4
      }
      AP.set(PP, fP)
    }

    function FJ(PP, JP, RP, AP) {
      let fP = PP.length;
      switch (fP) {
        case 1:
          JP[RP++] = 212;
          break;
        case 2:
          JP[RP++] = 213;
          break;
        case 4:
          JP[RP++] = 214;
          break;
        case 8:
          JP[RP++] = 215;
          break;
        case 16:
          JP[RP++] = 216;
          break;
        default:
          fP < 256 ? (JP[RP++] = 199, JP[RP++] = fP) : fP < 65536 ? (JP[RP++] = 200, JP[RP++] = fP >> 8, JP[RP++] = 255 & fP) : (JP[RP++] = 201, JP[RP++] = fP >> 24, JP[RP++] = fP >> 16 & 255, JP[RP++] = fP >> 8 & 255, JP[RP++] = 255 & fP)
      }
      return JP[RP++] = AP, JP.set(PP, RP), RP += fP
    }

    function kJ(PP, JP, RP) {
      if (OJ.length > 0) {
        YJ.setUint32(OJ.position + PP, mJ + RP - OJ.position - PP), OJ.stringsPosition = mJ - PP;
        let AP = OJ;
        OJ = null, JP(AP[0]), JP(AP[1])
      }
    }

    function qJ(PP) {
      if (PP.Class) {
        if (!PP.pack && !PP.write) throw new Error("Extension has no pack or write function");
        if (PP.pack && !PP.type) throw new Error("Extension has no type (numeric code to identify the extension)");
        pJ.unshift(PP.Class), zJ.unshift(PP)
      }! function(PP) {
        PP.unpack ? LP[PP.type] = PP.unpack : LP[PP.type] = PP
      }(PP)
    }

    function eJ(PP, JP) {
      return PP.isCompatible = PP => {
        let RP = !PP || (JP.lastNamedStructuresLength || 0) === PP.length;
        return RP || JP._mergeStructures(PP), RP
      }, PP
    }
    pJ = [Date, Set, Error, RegExp, ArrayBuffer, Object.getPrototypeOf(Uint8Array.prototype).constructor, ZP], zJ = [{
      pack(PP, JP, RP) {
        let AP = PP.getTime() / 1e3;
        if ((this.useTimestamp32 || 0 === PP.getMilliseconds()) && AP >= 0 && AP < 4294967296) {
          let {
            target: PP,
            targetView: RP,
            position: fP
          } = JP(6);
          PP[fP++] = 214, PP[fP++] = 255, RP.setUint32(fP, AP)
        } else if (AP > 0 && AP < 4294967296) {
          let {
            target: RP,
            targetView: fP,
            position: sP
          } = JP(10);
          RP[sP++] = 215, RP[sP++] = 255, fP.setUint32(sP, 4e6 * PP.getMilliseconds() + (AP / 1e3 / 4294967296 | 0)), fP.setUint32(sP + 4, AP)
        } else if (isNaN(AP)) {
          if (this.onInvalidDate) return JP(0), RP(this.onInvalidDate());
          let {
            target: PP,
            targetView: AP,
            position: fP
          } = JP(3);
          PP[fP++] = 212, PP[fP++] = 255, PP[fP++] = 255
        } else {
          let {
            target: RP,
            targetView: fP,
            position: sP
          } = JP(15);
          RP[sP++] = 199, RP[sP++] = 12, RP[sP++] = 255, fP.setUint32(sP, 1e6 * PP.getMilliseconds()), fP.setBigInt64(sP + 4, BigInt(Math.floor(AP)))
        }
      }
    }, {
      pack(PP, JP, RP) {
        if (this.setAsEmptyObject) return JP(0), RP({});
        let AP = Array.from(PP),
          {
            target: fP,
            position: sP
          } = JP(this.moreTypes ? 3 : 0);
        this.moreTypes && (fP[sP++] = 212, fP[sP++] = 115, fP[sP++] = 0), RP(AP)
      }
    }, {
      pack(PP, JP, RP) {
        let {
          target: AP,
          position: fP
        } = JP(this.moreTypes ? 3 : 0);
        this.moreTypes && (AP[fP++] = 212, AP[fP++] = 101, AP[fP++] = 0), RP([PP.name, PP.message, PP.cause])
      }
    }, {
      pack(PP, JP, RP) {
        let {
          target: AP,
          position: fP
        } = JP(this.moreTypes ? 3 : 0);
        this.moreTypes && (AP[fP++] = 212, AP[fP++] = 120, AP[fP++] = 0), RP([PP.source, PP.flags])
      }
    }, {
      pack(PP, JP) {
        this.moreTypes ? NJ(PP, 16, JP) : cJ(ZJ ? Buffer.from(PP) : new Uint8Array(PP), JP)
      }
    }, {
      pack(PP, JP) {
        let RP = PP.constructor;
        RP !== DJ && this.moreTypes ? NJ(PP, RJ.indexOf(RP.name), JP) : cJ(PP, JP)
      }
    }, {
      pack(PP, JP) {
        let {
          target: RP,
          position: AP
        } = JP(1);
        RP[AP] = 193
      }
    }];
    let dJ = new oJ({
      useRecords: !1
    });
    const KJ = dJ.pack,
      BJ = dJ.pack,
      QJ = oJ,
      {
        NEVER: CJ,
        ALWAYS: MJ,
        DECIMAL_ROUND: UJ,
        DECIMAL_FIT: tJ
      } = vJ,
      bJ = 512,
      VJ = 1024,
      EJ = 2048;
    const uJ = function(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!PP || "object" !== typeof PP) throw new Error("first argument must be an Iterable, Async Iterable, Iterator, Async Iterator, or a promise");
        const RP = new iP(JP);
        let AP;
        const fP = PP => {
          let JP;
          AP && (PP = Buffer.concat([AP, PP]), AP = void 0);
          try {
            JP = RP.unpackMultiple(PP)
          } catch (fP) {
            if (!fP.incomplete) throw fP;
            AP = PP.slice(fP.lastPosition), JP = fP.values
          }
          return JP
        };
        return "function" === typeof PP[Symbol.iterator] ? function*() {
          for (const JP of PP) yield* fP(JP)
        }() : "function" === typeof PP[Symbol.asyncIterator] ? async function*() {
          for await (const JP of PP) yield* fP(JP)
        }(): void 0
      },
      PR = function(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (PP && "object" === typeof PP) {
          if ("function" === typeof PP[Symbol.iterator]) return function*(PP, JP) {
            const RP = new oJ(JP);
            for (const AP of PP) yield RP.pack(AP)
          }(PP, JP);
          if ("function" === typeof PP.then || "function" === typeof PP[Symbol.asyncIterator]) return async function*(PP, JP) {
            const RP = new oJ(JP);
            for await (const AP of PP) yield RP.pack(AP)
          }(PP, JP);
          throw new Error("first argument must be an Iterable, Async Iterable, Iterator, Async Iterator, or a Promise")
        }
        throw new Error("first argument must be an Iterable, Async Iterable, or a Promise for an Async Iterable")
      },
      JR = !1,
      RR = !0
  },
  11543: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      $changes: () => zP,
      $childType: () => pP,
      $decoder: () => IP,
      $deleteByIndex: () => vP,
      $encoder: () => wP,
      $filter: () => gP,
      $getByIndex: () => jP,
      $numFields: () => YP,
      $refId: () => GP,
      $track: () => lP,
      $values: () => nP,
      ArraySchema: () => RA,
      Callbacks: () => Rf,
      ChangeTree: () => mR,
      CollectionSchema: () => sA,
      Decoder: () => UA,
      Encoder: () => BA,
      FieldBuilder: () => lA,
      MapSchema: () => fA,
      Metadata: () => UJ,
      OPERATION: () => fP,
      Reflection: () => EA,
      ReflectionField: () => bA,
      ReflectionType: () => VA,
      Root: () => OA,
      Schema: () => WA,
      SetSchema: () => SA,
      StateCallbackStrategy: () => Jf,
      StateView: () => cA,
      StreamSchema: () => GA,
      TypeContext: () => eJ,
      createPool: () => ff,
      decode: () => HJ,
      decodeKeyValueOperation: () => bR,
      decodeSchemaOperation: () => tR,
      defineCustomTypes: () => TJ,
      defineTypes: () => aA,
      deprecated: () => TA,
      dumpChanges: () => iA,
      encode: () => JJ,
      encodeArray: () => kR,
      encodeIndexedEntry: () => cR,
      encodeKeyValueOperation: () => FR,
      encodeMapEntry: () => NR,
      encodeSchemaOperation: () => oR,
      Hy: () => zA,
      fullStateOnly: () => HA,
      getDecoderStateCallbacks: () => uA,
      getEncodeDescriptor: () => PR,
      getRawChangesCallback: () => Pf,
      isBuilder: () => wA,
      patchOnly: () => LA,
      registerType: () => DJ,
      schema: () => YA,
      t: () => vA,
      type: () => ZA,
      unreliable: () => xA,
      view: () => pA
    });
    const AP = 255;
    var fP;

    function sP(PP) {
      Object.defineProperty(PP, Symbol.metadata, {
        value: void 0,
        writable: !0,
        configurable: !0,
        enumerable: !1
      })
    }! function(PP) {
      PP[PP.ADD = 128] = "ADD", PP[PP.REPLACE = 0] = "REPLACE", PP[PP.DELETE = 64] = "DELETE", PP[PP.DELETE_AND_MOVE = 96] = "DELETE_AND_MOVE", PP[PP.MOVE_AND_ADD = 160] = "MOVE_AND_ADD", PP[PP.DELETE_AND_ADD = 192] = "DELETE_AND_ADD", PP[PP.CLEAR = 10] = "CLEAR", PP[PP.REVERSE = 15] = "REVERSE", PP[PP.MOVE = 32] = "MOVE", PP[PP.DELETE_BY_REFID = 33] = "DELETE_BY_REFID", PP[PP.ADD_BY_REFID = 129] = "ADD_BY_REFID"
    }(fP || (fP = {})), Symbol.metadata ??= Symbol.for("Symbol.metadata");
    const SP = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof global ? global : "undefined" !== typeof self ? self : "undefined" !== typeof window ? window : {};
    if ("function" === typeof Symbol && "function" !== typeof Symbol.for) {
      const PP = "colyseus.symbolRegistry",
        JP = SP[PP] || (SP[PP] = Object.create(null));
      Symbol.for = function(PP) {
        return JP[PP] || (JP[PP] = Symbol(PP))
      }, Symbol.keyFor = function(PP) {
        for (const RP in JP)
          if (JP[RP] === PP) return RP
      }
    }
    const GP = Symbol.for("$refId"),
      lP = "~track",
      wP = "~encoder",
      IP = "~decoder",
      gP = "~filter",
      jP = "~getByIndex",
      vP = "~deleteByIndex",
      yP = "~resyncPrune",
      zP = Symbol.for("$changes"),
      pP = Symbol.for("$childType"),
      xP = Symbol.for("$proxyTarget"),
      LP = "~onEncodeEnd",
      HP = "~reset",
      ZP = "~onDecodeEnd",
      nP = Symbol.for("$values"),
      DP = "~builder",
      TP = "~descriptors",
      hP = "~__encodeDescriptor",
      aP = "~encoders",
      YP = "~__numFields",
      iP = "~__refTypeFieldIndexes",
      WP = "~__viewFieldIndexes",
      mP = "$__fieldIndexesByViewTag",
      OP = "~__unreliableFieldIndexes",
      rP = "~__patchOnlyFieldIndexes",
      XP = "~__fullSyncSkipIndexes",
      oP = "~__fullStateOnlyFieldIndexes",
      NP = "~__streamFieldIndexes",
      cP = "~__streamPriorities";
    let FP;
    try {
      FP = new TextEncoder
    } catch (sf) {}
    const kP = new ArrayBuffer(8),
      qP = new Int32Array(kP),
      eP = new Float32Array(kP),
      dP = new Float64Array(kP),
      KP = new BigInt64Array(kP),
      BP = "undefined" !== typeof Buffer && Buffer.byteLength ? Buffer.byteLength : function(PP, JP) {
        for (var RP = 0, AP = 0, fP = 0, sP = PP.length; fP < sP; fP++)(RP = PP.charCodeAt(fP)) < 128 ? AP += 1 : RP < 2048 ? AP += 2 : RP < 55296 || RP >= 57344 ? AP += 3 : (fP++, AP += 4);
        return AP
      };

    function QP(PP, JP, RP) {
      for (var AP = 0, fP = 0, sP = JP.length; fP < sP; fP++)(AP = JP.charCodeAt(fP)) < 128 ? PP[RP.offset++] = AP : AP < 2048 ? (PP[RP.offset] = 192 | AP >> 6, PP[RP.offset + 1] = 128 | 63 & AP, RP.offset += 2) : AP < 55296 || AP >= 57344 ? (PP[RP.offset] = 224 | AP >> 12, PP[RP.offset + 1] = 128 | AP >> 6 & 63, PP[RP.offset + 2] = 128 | 63 & AP, RP.offset += 3) : (fP++, AP = 65536 + ((1023 & AP) << 10 | 1023 & JP.charCodeAt(fP)), PP[RP.offset] = 240 | AP >> 18, PP[RP.offset + 1] = 128 | AP >> 12 & 63, PP[RP.offset + 2] = 128 | AP >> 6 & 63, PP[RP.offset + 3] = 128 | 63 & AP, RP.offset += 4)
    }

    function CP(PP, JP, RP) {
      PP[RP.offset++] = 255 & JP
    }

    function MP(PP, JP, RP) {
      PP[RP.offset++] = 255 & JP, PP[RP.offset++] = JP >> 8 & 255
    }

    function UP(PP, JP, RP) {
      PP[RP.offset++] = 255 & JP, PP[RP.offset++] = JP >> 8 & 255
    }

    function tP(PP, JP, RP) {
      PP[RP.offset++] = 255 & JP, PP[RP.offset++] = JP >> 8 & 255, PP[RP.offset++] = JP >> 16 & 255, PP[RP.offset++] = JP >> 24 & 255
    }

    function bP(PP, JP, RP) {
      const AP = JP >> 24,
        fP = JP >> 16,
        sP = JP >> 8,
        SP = JP;
      PP[RP.offset++] = 255 & SP, PP[RP.offset++] = 255 & sP, PP[RP.offset++] = 255 & fP, PP[RP.offset++] = 255 & AP
    }

    function VP(PP, JP, RP) {
      const AP = Math.floor(JP / Math.pow(2, 32));
      bP(PP, JP >>> 0, RP), bP(PP, AP, RP)
    }

    function EP(PP, JP, RP) {
      const AP = JP / Math.pow(2, 32) | 0;
      bP(PP, JP >>> 0, RP), bP(PP, AP, RP)
    }

    function uP(PP, JP, RP) {
      eP[0] = JP, tP(PP, qP[0], RP)
    }

    function PJ(PP, JP, RP) {
      dP[0] = JP, tP(PP, qP[0], RP), tP(PP, qP[1], RP)
    }
    const JJ = {
        int8: CP,
        uint8: function(PP, JP, RP) {
          PP[RP.offset++] = 255 & JP
        },
        int16: MP,
        uint16: UP,
        int32: tP,
        uint32: bP,
        int64: VP,
        uint64: EP,
        bigint64: function(PP, JP, RP) {
          KP[0] = BigInt.asIntN(64, JP), tP(PP, qP[0], RP), tP(PP, qP[1], RP)
        },
        biguint64: function(PP, JP, RP) {
          KP[0] = BigInt.asIntN(64, JP), tP(PP, qP[0], RP), tP(PP, qP[1], RP)
        },
        float32: uP,
        float64: PJ,
        boolean: function(PP, JP, RP) {
          PP[RP.offset++] = JP ? 1 : 0
        },
        string: function(PP, JP, RP) {
          JP || (JP = "");
          let AP = BP(JP, "utf8"),
            fP = 0;
          if (AP < 32) PP[RP.offset++] = 160 | AP, fP = 1;
          else if (AP < 256) PP[RP.offset++] = 217, PP[RP.offset++] = AP, fP = 2;
          else if (AP < 65536) PP[RP.offset++] = 218, UP(PP, AP, RP), fP = 3;
          else {
            if (!(AP < 4294967296)) throw new Error("String too long");
            PP[RP.offset++] = 219, bP(PP, AP, RP), fP = 5
          }
          return QP(PP, JP, RP), fP + AP
        },
        number: function PP(JP, RP, AP) {
          return isNaN(RP) ? PP(JP, 0, AP) : isFinite(RP) ? RP !== (0 | RP) ? Math.abs(RP) <= 34028235e31 && (eP[0] = RP, Math.abs(Math.abs(eP[0]) - Math.abs(RP)) < 1e-4) ? (JP[AP.offset++] = 202, uP(JP, RP, AP), 5) : (JP[AP.offset++] = 203, PJ(JP, RP, AP), 9) : RP >= 0 ? RP < 128 ? (JP[AP.offset++] = 255 & RP, 1) : RP < 256 ? (JP[AP.offset++] = 204, JP[AP.offset++] = 255 & RP, 2) : RP < 65536 ? (JP[AP.offset++] = 205, UP(JP, RP, AP), 3) : RP < 4294967296 ? (JP[AP.offset++] = 206, bP(JP, RP, AP), 5) : (JP[AP.offset++] = 207, EP(JP, RP, AP), 9) : RP >= -32 ? (JP[AP.offset++] = 224 | RP + 32, 1) : RP >= -128 ? (JP[AP.offset++] = 208, CP(JP, RP, AP), 2) : RP >= -32768 ? (JP[AP.offset++] = 209, MP(JP, RP, AP), 3) : RP >= -2147483648 ? (JP[AP.offset++] = 210, tP(JP, RP, AP), 5) : (JP[AP.offset++] = 211, VP(JP, RP, AP), 9) : PP(JP, RP > 0 ? Number.MAX_SAFE_INTEGER : -Number.MAX_SAFE_INTEGER, AP)
        },
        utf8Write: QP,
        utf8Length: BP
      },
      RJ = new ArrayBuffer(8),
      AJ = new Int32Array(RJ),
      fJ = new Float32Array(RJ),
      sJ = new Float64Array(RJ),
      SJ = new BigUint64Array(RJ),
      GJ = new BigInt64Array(RJ);

    function lJ(PP, JP, RP) {
      RP > PP.length - JP.offset && (RP = PP.length - JP.offset);
      for (var AP = "", fP = 0, sP = JP.offset, SP = JP.offset + RP; sP < SP; sP++) {
        var GP = PP[sP];
        if (0 !== (128 & GP))
          if (192 !== (224 & GP))
            if (224 !== (240 & GP)) {
              if (240 !== (248 & GP)) {
                console.error("decode.utf8Read(): Invalid byte " + GP + " at offset " + sP + ". Skip to end of string: " + (JP.offset + RP));
                break
              }(fP = (7 & GP) << 18 | (63 & PP[++sP]) << 12 | (63 & PP[++sP]) << 6 | 63 & PP[++sP]) >= 65536 ? (fP -= 65536, AP += String.fromCharCode(55296 + (fP >>> 10), 56320 + (1023 & fP))) : AP += String.fromCharCode(fP)
            } else AP += String.fromCharCode((15 & GP) << 12 | (63 & PP[++sP]) << 6 | 63 & PP[++sP]);
        else AP += String.fromCharCode((31 & GP) << 6 | 63 & PP[++sP]);
        else AP += String.fromCharCode(GP)
      }
      return JP.offset += RP, AP
    }

    function wJ(PP, JP) {
      return IJ(PP, JP) << 24 >> 24
    }

    function IJ(PP, JP) {
      return PP[JP.offset++]
    }

    function gJ(PP, JP) {
      return jJ(PP, JP) << 16 >> 16
    }

    function jJ(PP, JP) {
      return PP[JP.offset++] | PP[JP.offset++] << 8
    }

    function vJ(PP, JP) {
      return PP[JP.offset++] | PP[JP.offset++] << 8 | PP[JP.offset++] << 16 | PP[JP.offset++] << 24
    }

    function yJ(PP, JP) {
      return vJ(PP, JP) >>> 0
    }

    function zJ(PP, JP) {
      return AJ[0] = vJ(PP, JP), fJ[0]
    }

    function pJ(PP, JP) {
      return AJ[0] = vJ(PP, JP), AJ[1] = vJ(PP, JP), sJ[0]
    }

    function xJ(PP, JP) {
      const RP = yJ(PP, JP);
      return vJ(PP, JP) * Math.pow(2, 32) + RP
    }

    function LJ(PP, JP) {
      const RP = yJ(PP, JP);
      return yJ(PP, JP) * Math.pow(2, 32) + RP
    }
    const HJ = {
        utf8Read: lJ,
        int8: wJ,
        uint8: IJ,
        int16: gJ,
        uint16: jJ,
        int32: vJ,
        uint32: yJ,
        float32: zJ,
        float64: pJ,
        int64: xJ,
        uint64: LJ,
        bigint64: function(PP, JP) {
          return AJ[0] = vJ(PP, JP), AJ[1] = vJ(PP, JP), GJ[0]
        },
        biguint64: function(PP, JP) {
          return AJ[0] = vJ(PP, JP), AJ[1] = vJ(PP, JP), SJ[0]
        },
        boolean: function(PP, JP) {
          return IJ(PP, JP) > 0
        },
        string: function(PP, JP) {
          const RP = PP[JP.offset++];
          let AP;
          return RP < 192 ? AP = 31 & RP : 217 === RP ? AP = IJ(PP, JP) : 218 === RP ? AP = jJ(PP, JP) : 219 === RP && (AP = yJ(PP, JP)), lJ(PP, JP, AP)
        },
        number: function(PP, JP) {
          const RP = PP[JP.offset++];
          return RP < 128 ? RP : 202 === RP ? zJ(PP, JP) : 203 === RP ? pJ(PP, JP) : 204 === RP ? IJ(PP, JP) : 205 === RP ? jJ(PP, JP) : 206 === RP ? yJ(PP, JP) : 207 === RP ? LJ(PP, JP) : 208 === RP ? wJ(PP, JP) : 209 === RP ? gJ(PP, JP) : 210 === RP ? vJ(PP, JP) : 211 === RP ? xJ(PP, JP) : RP > 223 ? -1 * (255 - RP + 1) : void 0
        },
        stringCheck: function(PP, JP) {
          const RP = PP[JP.offset];
          return RP < 192 && RP > 160 || 217 === RP || 218 === RP || 219 === RP
        }
      },
      ZJ = {},
      nJ = new Map;

    function DJ(PP, JP) {
      JP.constructor && (Object.prototype.hasOwnProperty.call(JP, "constructor") && null == JP.constructor[Symbol.metadata] && sP(JP.constructor), nJ.set(JP.constructor, PP), ZJ[PP] = JP), JP.encode && (JJ[PP] = JP.encode), JP.decode && (HJ[PP] = JP.decode)
    }

    function TJ(PP) {
      for (const JP in PP) DJ(JP, PP[JP]);
      return PP => ZA(PP)
    }
    const hJ = "ArraySchema does not support streaming \u2014 positional ops (splice / unshift / reverse) shift subsequent indexes, so holding ADDs back for a later tick under `maxPerTick` would desync the decoder. Use `t.stream(X)` (stable monotonic positions) or `t.map(X).stream()` (stable keys) instead.";

    function aJ() {
      return {
        pendingByView: new Map,
        sentByView: new Map,
        broadcastPending: new Set,
        sentBroadcast: new Set,
        broadcastDeletes: new Set,
        maxPerTick: 32
      }
    }

    function YJ(PP) {
      return PP._stream ??= aJ()
    }

    function iJ(PP, JP, RP) {
      0 === JP.activeViews.size && YJ(PP).broadcastPending.add(RP)
    }

    function WJ(PP, JP, RP, AP) {
      const sP = PP._stream;
      if (void 0 === sP) return !0;
      let SP = !1;
      return sP.broadcastPending.delete(AP) ? SP = !0 : sP.sentBroadcast.delete(AP) && sP.broadcastDeletes.add(AP), JP.forEachActiveView((PP => {
        const JP = sP.pendingByView.get(PP.id);
        if (JP?.has(AP)) return JP.delete(AP), void(SP = !0);
        const GP = sP.sentByView.get(PP.id);
        if (GP?.has(AP)) {
          GP.delete(AP);
          let JP = PP.changes.get(RP);
          void 0 === JP && (JP = new Map, PP.changes.set(RP, JP)), JP.set(AP, fP.DELETE)
        }
      })), SP
    }

    function mJ(PP, JP) {
      const RP = PP._stream?.pendingByView;
      if (void 0 === RP) return !1;
      for (const [AP, fP] of RP)
        if (fP.size > 0 && void 0 !== JP.activeViews.get(AP)?.deref()) return !0;
      return !1
    }

    function OJ(PP) {
      const JP = PP._stream;
      return void 0 !== JP && (JP.broadcastPending.size > 0 || JP.broadcastDeletes.size > 0)
    }

    function rJ(PP, JP, RP) {
      const AP = YJ(PP);
      let fP = AP.pendingByView.get(JP);
      void 0 === fP && (fP = new Set, AP.pendingByView.set(JP, fP)), fP.add(RP)
    }

    function XJ(PP, JP) {
      const RP = PP._stream;
      void 0 !== RP && (RP.pendingByView.delete(JP), RP.sentByView.delete(JP), RP.priorityByView?.delete(JP))
    }
    const oJ = {
      8: "uint8",
      16: "uint16",
      32: "uint32"
    };

    function NJ(PP) {
      if (null == PP || "object" !== typeof PP) throw new Error("t.quantized(): options object with { min, max } is required.");
      const {
        min: JP,
        max: RP
      } = PP;
      if ("number" !== typeof JP || "number" !== typeof RP || !(RP > JP) || !Number.isFinite(JP) || !Number.isFinite(RP)) throw new Error(`t.quantized(): require finite min < max (got min=${JP}, max=${RP}).`);
      const AP = PP.bits ?? 16;
      if (8 !== AP && 16 !== AP && 32 !== AP) throw new Error(`t.quantized(): bits must be 8, 16 or 32 (got ${AP}).`);
      const fP = PP.mode ?? "clamp";
      if ("clamp" !== fP && "wrap" !== fP) throw new Error(`t.quantized(): mode must be "clamp" or "wrap" (got ${JSON.stringify(fP)}).`);
      const sP = "wrap" === fP,
        SP = Math.pow(2, AP);
      return {
        min: JP,
        max: RP,
        bits: AP,
        wrap: sP,
        wire: oJ[AP],
        range: RP - JP,
        span: sP ? SP : JP === -RP ? SP - 2 : SP - 1
      }
    }

    function cJ(PP) {
      return null !== PP && "object" === typeof PP && void 0 !== PP.quantized
    }

    function FJ(PP, JP) {
      if (PP.wrap) {
        if (!Number.isFinite(JP)) return 0;
        const RP = PP.range;
        let AP = (JP - PP.min) % RP;
        AP < 0 && (AP += RP);
        const fP = PP.span;
        return Math.floor(AP / RP * fP + .5) % fP
      }
      if (JP !== JP) return 0;
      const RP = JP < PP.min ? PP.min : JP > PP.max ? PP.max : JP;
      return Math.floor((RP - PP.min) / PP.range * PP.span + .5)
    }

    function kJ(PP, JP) {
      return PP.min + JP / PP.span * PP.range
    }

    function qJ(PP) {
      const JP = JJ[PP.wire];
      return (RP, AP, fP) => JP(RP, FJ(PP, AP), fP)
    }
    class eJ {
      types = {};
      schemas = new Map;
      hasFilters = !1;
      static inheritedTypes = new WeakMap;
      static cachedContexts = new WeakMap;
      static register(PP) {
        const JP = Object.getPrototypeOf(PP);
        if (JP !== WA) {
          let RP = eJ.inheritedTypes.get(JP);
          RP || (RP = new Set, eJ.inheritedTypes.set(JP, RP)), RP.add(PP)
        }
      }
      static cache(PP) {
        let JP = eJ.cachedContexts.get(PP);
        return JP || (JP = new eJ(PP), eJ.cachedContexts.set(PP, JP)), JP
      }
      constructor(PP) {
        PP && this.discoverTypes(PP)
      }
      has(PP) {
        return this.schemas.has(PP)
      }
      get(PP) {
        return this.types[PP]
      }
      add(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.schemas.size;
        return !this.schemas.has(PP) && (this.types[JP] = PP, null == PP[Symbol.metadata] && UJ.initialize(PP), this.schemas.set(PP, JP), !0)
      }
      getTypeId(PP) {
        return this.schemas.get(PP)
      }
      discoverTypes(PP) {
        if (!this.add(PP)) return;
        eJ.inheritedTypes.get(PP)?.forEach((PP => {
          this.discoverTypes(PP)
        }));
        let JP = PP;
        for (;
          (JP = Object.getPrototypeOf(JP)) && JP !== WA && JP !== Function.prototype;) this.discoverTypes(JP);
        const RP = PP[Symbol.metadata];
        (RP[WP] || RP[NP]) && (this.hasFilters = !0);
        for (const AP in RP) {
          const PP = RP[AP].type;
          if ("string" !== typeof PP && !cJ(PP))
            if ("function" === typeof PP) this.discoverTypes(PP);
            else {
              const JP = Object.values(PP)[0];
              if ("string" === typeof JP) continue;
              this.discoverTypes(JP)
            }
        }
      }
      debug() {
        return `TypeContext ->\n\tSchema types: ${this.schemas.size}\n\thasFilters: ${this.hasFilters}`
      }
    }

    function dJ(PP) {
      const JP = BJ(PP);
      return JP ? {
        complexTypeKlass: ZJ[JP],
        childType: PP[JP]
      } : {
        complexTypeKlass: !1,
        childType: PP
      }
    }

    function KJ(PP, JP) {
      const RP = QJ(PP),
        AP = BJ(RP),
        fP = AP && BJ(RP[AP]);
      if (fP) throw new Error(`${JP?`${JP}: `:""}@colyseus/schema: nested collections are not supported ("${AP}" of "${fP}"). Collections can only hold primitive types or Schema classes, wrap the inner ${fP} in a Schema class.`);
      return RP
    }

    function BJ(PP) {
      return "object" === typeof PP && null !== PP ? Object.keys(PP).find((PP => void 0 !== ZJ[PP])) : void 0
    }

    function QJ(PP) {
      if ("object" !== typeof PP || null === PP) return PP;
      if (Array.isArray(PP)) return {
        array: QJ(PP[0])
      };
      const JP = function(PP) {
        const JP = Object.keys(PP),
          RP = JP.filter((PP => /\d+/.test(PP)));
        if (RP.length > 0 && RP.length === JP.length / 2 && PP[PP[RP[0]]] == RP[0]) return "number";
        if (JP.length > 0 && JP.every((JP => PP[JP] === JP))) return "string"
      }(PP);
      if (JP) return JP;
      if (cJ(PP)) return "string" === typeof PP.quantized.wire ? PP : {
        quantized: NJ(PP.quantized)
      };
      if (void 0 !== PP.type) return QJ(PP.type);
      const RP = BJ(PP);
      return RP && (PP[RP] = QJ(PP[RP])), PP
    }
    const CJ = [iP, OP, rP, XP, oP, NP, aP];

    function MJ(PP, JP, RP) {
      PP[JP] || Object.defineProperty(PP, JP, {
        value: [],
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), PP[JP].push(RP)
    }
    const UJ = {
        addField(PP, JP, RP, AP, fP) {
          if (JP >= 63) throw new Error(`Can't define field '${RP}'.\nSchema instances may only have up to 63 fields.`);
          PP[JP] = Object.assign(PP[JP] || {}, {
            type: AP,
            index: JP,
            name: RP
          }), Object.defineProperty(PP, TP, {
            value: PP[TP] || {},
            enumerable: !1,
            configurable: !0
          }), PP[TP][RP] = fP || {
            value: void 0,
            writable: !0,
            enumerable: !0,
            configurable: !0
          }, Object.defineProperty(PP, YP, {
            value: JP,
            enumerable: !1,
            configurable: !0
          }), Object.defineProperty(PP, RP, {
            value: JP,
            enumerable: !1,
            configurable: !0
          }), "string" === typeof PP[JP].type || cJ(PP[JP].type) || (void 0 === PP[iP] && Object.defineProperty(PP, iP, {
            value: [],
            enumerable: !1,
            configurable: !0
          }), PP[iP].push(JP));
          const sP = PP[JP].type;
          if (sP && "object" === typeof sP && void 0 !== sP.stream) {
            if (void 0 !== sP.array) throw new Error(hJ);
            PP[JP].stream = !0, PP[NP] || Object.defineProperty(PP, NP, {
              value: [],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), PP[NP].includes(JP) || PP[NP].push(JP);
            const fP = AP?.priority;
            "function" === typeof fP && UJ.setStreamPriority(PP, RP, fP)
          }
        },
        setTag(PP, JP, RP) {
          const AP = PP[JP];
          if (PP[AP].tag = RP, PP[WP] || (Object.defineProperty(PP, WP, {
              value: [],
              enumerable: !1,
              configurable: !0
            }), Object.defineProperty(PP, mP, {
              value: {},
              enumerable: !1,
              configurable: !0
            })), PP[WP].push(AP), RP < 0) PP[mP][RP] || (PP[mP][RP] = []), PP[mP][RP].push(AP);
          else
            for (let fP = RP; fP > 0; fP &= fP - 1) {
              const JP = fP & -fP;
              PP[mP][JP] || (PP[mP][JP] = []), PP[mP][JP].push(AP)
            }
        },
        setUnreliable(PP, JP) {
          const RP = PP[JP];
          if ("string" !== typeof PP[RP].type) throw new Error(`@unreliable cannot be applied to ref-type field "${JP}". For ref-type fields, mark each primitive sub-field with @unreliable instead. See README "Limitations and best practices".`);
          PP[RP].unreliable = !0, PP[OP] || Object.defineProperty(PP, OP, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), PP[OP].push(RP)
        },
        setPatchOnly(PP, JP) {
          const RP = PP[JP];
          if (PP[RP].fullStateOnly) throw new Error(`field "${JP}" cannot be both patchOnly and fullStateOnly \u2014 those are the only two delivery channels, so the field would never reach a client.`);
          PP[RP].patchOnly = !0, MJ(PP, rP, RP), MJ(PP, XP, RP)
        },
        setDeprecated(PP, JP) {
          const RP = PP[JP];
          PP[RP].deprecated = !0, MJ(PP, XP, RP), Object.defineProperty(PP, RP, {
            value: PP[RP],
            enumerable: !1,
            configurable: !0
          })
        },
        setFullStateOnly(PP, JP) {
          const RP = PP[JP];
          if (PP[RP].patchOnly) throw new Error(`field "${JP}" cannot be both patchOnly and fullStateOnly \u2014 those are the only two delivery channels, so the field would never reach a client.`);
          PP[RP].fullStateOnly = !0, MJ(PP, oP, RP)
        },
        setStream(PP, JP) {
          const RP = PP[JP];
          PP[RP].stream = !0, PP[NP] || Object.defineProperty(PP, NP, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), PP[NP].push(RP)
        },
        setStreamPriority(PP, JP, RP) {
          const AP = PP[JP];
          PP[cP] || Object.defineProperty(PP, cP, {
            value: {},
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), PP[cP][AP] = RP
        },
        getStreamPriority: (PP, JP) => PP?.[cP]?.[JP],
        defineField(PP, JP, RP, AP, fP) {
          const sP = KJ(fP, `${PP.name}.${AP}`),
            {
              complexTypeKlass: SP,
              childType: GP
            } = dJ(sP);
          UJ.addField(JP, RP, AP, sP, DA(AP, RP, GP, SP)), JP[TP][AP] && Object.defineProperty(PP.prototype, AP, JP[TP][AP]), ("string" === typeof sP || cJ(sP)) && (JP[aP] || Object.defineProperty(JP, aP, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), JP[aP][RP] = "string" === typeof sP ? JJ[sP] : qJ(sP.quantized))
        },
        setFields(PP, JP) {
          const RP = PP.prototype.constructor;
          eJ.register(RP);
          const AP = Object.getPrototypeOf(RP),
            fP = AP && AP[Symbol.metadata],
            sP = UJ.initialize(RP);
          RP[lP] || (RP[lP] = WA[lP]), RP[wP] || (RP[wP] = WA[wP]), RP[IP] || (RP[IP] = WA[IP]), RP.prototype.toJSON || (RP.prototype.toJSON = WA.prototype.toJSON);
          let SP = sP[YP] ?? (fP && fP[YP]) ?? -1;
          SP++, sP[aP] || Object.defineProperty(sP, aP, {
            value: fP?.[aP] ? [...fP[aP]] : [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          });
          for (const GP in JP) {
            if (void 0 !== sP[GP]) throw new Error(`@colyseus/schema: Duplicate '${GP}' definition on '${RP.name||"(anonymous)"}'.`);
            UJ.defineField(RP, sP, SP, GP, JP[GP]), SP++
          }
          return PP
        },
        isDeprecated: (PP, JP) => !0 === PP[JP].deprecated,
        initialize(PP) {
          const JP = Object.getPrototypeOf(PP),
            RP = JP[Symbol.metadata];
          let AP = PP[Symbol.metadata] ?? Object.create(null);
          if (JP !== WA && AP === RP && (AP = Object.create(null), RP)) {
            Object.setPrototypeOf(AP, RP), Object.defineProperty(AP, YP, {
              value: RP[YP],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), void 0 !== RP[WP] && (Object.defineProperty(AP, WP, {
              value: [...RP[WP]],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), Object.defineProperty(AP, mP, {
              value: {
                ...RP[mP]
              },
              enumerable: !1,
              configurable: !0,
              writable: !0
            }));
            for (const PP of CJ) {
              const JP = RP[PP];
              void 0 !== JP && Object.defineProperty(AP, PP, {
                value: [...JP],
                enumerable: !1,
                configurable: !0,
                writable: !0
              })
            }
            Object.defineProperty(AP, TP, {
              value: {
                ...RP[TP]
              },
              enumerable: !1,
              configurable: !0,
              writable: !0
            })
          }
          return Object.defineProperty(PP, Symbol.metadata, {
            value: AP,
            writable: !1,
            configurable: !0
          }), AP
        },
        isValidInstance: PP => PP.constructor[Symbol.metadata] && Object.prototype.hasOwnProperty.call(PP.constructor[Symbol.metadata], YP),
        getFields(PP) {
          const JP = PP[Symbol.metadata],
            RP = {};
          for (let AP = 0; AP <= JP[YP]; AP++) RP[JP[AP].name] = JP[AP].type;
          return RP
        },
        hasViewTagAtIndex: (PP, JP) => PP?.[WP]?.includes(JP),
        hasUnreliableAtIndex: (PP, JP) => PP?.[OP]?.includes(JP),
        hasPatchOnlyAtIndex: (PP, JP) => PP?.[rP]?.includes(JP),
        hasFullStateOnlyAtIndex: (PP, JP) => PP?.[oP]?.includes(JP),
        hasStreamAtIndex: (PP, JP) => PP?.[NP]?.includes(JP)
      },
      tJ = (PP, JP, RP) => PP(JP, RP);
    class bJ {
      dirtyLow = 0;
      dirtyHigh = 0;
      ops;
      constructor(PP) {
        this.ops = new Uint8Array(Math.max(PP + 1, 1))
      }
      record(PP, JP) {
        const RP = this.ops[PP];
        0 === RP ? this.ops[PP] = JP : (RP === fP.DELETE || RP === fP.ADD && JP === fP.DELETE_AND_ADD) && (this.ops[PP] = fP.DELETE_AND_ADD), PP < 32 ? this.dirtyLow |= 1 << PP : this.dirtyHigh |= 1 << PP - 32
      }
      recordDelete(PP, JP) {
        this.ops[PP] = JP, PP < 32 ? this.dirtyLow |= 1 << PP : this.dirtyHigh |= 1 << PP - 32
      }
      recordRaw(PP, JP) {
        this.record(PP, JP)
      }
      operationAt(PP) {
        const JP = this.ops[PP];
        return 0 === JP ? void 0 : JP
      }
      setOperationAt(PP, JP) {
        this.ops[PP] = JP
      }
      forEach(PP) {
        this.forEachWithCtx(PP, tJ)
      }
      forEachWithCtx(PP, JP) {
        let RP = this.dirtyLow,
          AP = this.dirtyHigh;
        const fP = this.ops;
        for (; 0 !== RP;) {
          const AP = RP & -RP,
            sP = 31 - Math.clz32(AP);
          RP ^= AP, JP(PP, sP, fP[sP])
        }
        for (; 0 !== AP;) {
          const RP = AP & -AP,
            sP = 31 - Math.clz32(RP) + 32;
          AP ^= RP, JP(PP, sP, fP[sP])
        }
      }
      size() {
        return EJ(this.dirtyLow) + EJ(this.dirtyHigh)
      }
      has() {
        return 0 !== (this.dirtyLow | this.dirtyHigh)
      }
      reset() {
        this.dirtyLow = 0, this.dirtyHigh = 0, this.ops.fill(0)
      }
    }
    class VJ {
      Ey = new Map;
      pureOps = [];
      record(PP, JP) {
        const RP = this.Ey.get(PP);
        void 0 === RP ? this.Ey.set(PP, JP) : (RP === fP.DELETE || RP === fP.ADD && JP === fP.DELETE_AND_ADD) && this.Ey.set(PP, fP.DELETE_AND_ADD)
      }
      recordDelete(PP, JP) {
        this.Ey.set(PP, JP)
      }
      recordRaw(PP, JP) {
        this.Ey.set(PP, JP)
      }
      recordPure(PP) {
        this.pureOps.push([this.Ey.size, PP])
      }
      operationAt(PP) {
        return this.Ey.get(PP)
      }
      setOperationAt(PP, JP) {
        this.Ey.has(PP) && this.Ey.set(PP, JP)
      }
      forEach(PP) {
        this.forEachWithCtx(PP, tJ)
      }
      forEachWithCtx(PP, JP) {
        const RP = this.pureOps;
        if (RP.length > 0) {
          let AP = 0,
            fP = 0;
          for (const [sP, SP] of this.Ey) {
            for (; AP < RP.length && RP[AP][0] <= fP;) {
              const fP = RP[AP++][1];
              JP(PP, -fP, fP)
            }
            JP(PP, sP, SP), fP++
          }
          for (; AP < RP.length;) {
            const fP = RP[AP++][1];
            JP(PP, -fP, fP)
          }
        } else
          for (const [AP, fP] of this.Ey) JP(PP, AP, fP)
      }
      size() {
        return this.Ey.size + this.pureOps.length
      }
      has() {
        return this.Ey.size > 0 || this.pureOps.length > 0
      }
      reset() {
        this.Ey.clear(), this.pureOps.length = 0
      }
      shift(PP) {
        const JP = new Map;
        for (const [RP, AP] of this.Ey) JP.set(RP + PP, AP);
        this.Ey = JP
      }
    }

    function EJ(PP) {
      return 16843009 * ((PP = (858993459 & (PP -= PP >>> 1 & 1431655765)) + (PP >>> 2 & 858993459)) + (PP >>> 4) & 252645135) >>> 24
    }

    function uJ(PP) {
      if (void 0 === PP) return 0;
      let JP = 0;
      for (let RP = 0, AP = PP.length; RP < AP; RP++) {
        const AP = PP[RP];
        AP < 32 && (JP |= 1 << AP)
      }
      return JP
    }

    function PR(PP) {
      const JP = PP.constructor;
      if (Object.prototype.hasOwnProperty.call(JP, hP)) return JP[hP];
      const RP = JP[Symbol.metadata],
        AP = UJ.isValidInstance(PP),
        fP = (RP?.[WP]?.length ?? 0) > 0,
        sP = function(PP) {
          const JP = [],
            RP = [],
            AP = [],
            fP = [],
            sP = PP?.[YP];
          if (void 0 === sP) return {
            names: JP,
            types: RP,
            tags: AP,
            encoders: fP
          };
          const SP = PP[aP];
          for (let GP = 0; GP <= sP; GP++) {
            const sP = PP[GP];
            void 0 !== sP ? (JP[GP] = sP.name, RP[GP] = sP.type, AP[GP] = sP.tag, fP[GP] = SP?.[GP]) : (JP[GP] = void 0, RP[GP] = void 0, AP[GP] = void 0, fP[GP] = void 0)
          }
          return {
            names: JP,
            types: RP,
            tags: AP,
            encoders: fP
          }
        }(RP),
        SP = AP && !fP ? void 0 : JP[gP],
        GP = {
          encoder: JP[wP],
          filter: SP,
          metadata: RP,
          isSchema: AP,
          filterBitmask: AP ? uJ(RP?.[WP]) : 0,
          hasAnyFullStateOnly: (RP?.[oP]?.length ?? 0) > 0,
          hasAnyUnreliable: (RP?.[OP]?.length ?? 0) > 0,
          hasAnyStream: (RP?.[NP]?.length ?? 0) > 0,
          hasAnyView: fP,
          fullStateOnlyBitmask: uJ(RP?.[oP]),
          unreliableBitmask: uJ(RP?.[OP]),
          streamBitmask: uJ(RP?.[NP]),
          names: sP.names,
          types: sP.types,
          tags: sP.tags,
          encoders: sP.encoders
        };
      return Object.defineProperty(JP, hP, {
        value: GP,
        enumerable: !1,
        writable: !0,
        configurable: !0
      }), GP
    }

    function JR(PP, JP) {
      if (void 0 !== PP.parentRef && JP(PP.parentRef, PP._parentIndex)) return !0;
      for (let RP = PP.extraParents; void 0 !== RP; RP = RP.next)
        if (JP(RP.ref, RP.index)) return !0;
      return !1
    }
    const RR = (PP, JP) => {
        PP.isFieldUnreliable(JP) ? PP.ensureUnreliableRecorder().record(JP, fP.ADD) : PP.record(JP, fP.ADD)
      },
      AR = (PP, JP) => PP(JP);

    function fR(PP, JP, RP) {
      const AP = PP.refTarget;
      if (void 0 !== AP[pP]) {
        if (PP.isPatchOnly) return;
        if (Array.isArray(AP.items)) {
          const PP = AP.items;
          for (let AP = 0, fP = PP.length; AP < fP; AP++) void 0 !== PP[AP] && RP(JP, AP)
        } else if (void 0 !== AP.journal)
          for (const [PP, fP] of AP.journal.keyByIndex) AP.$items.has(fP) && RP(JP, PP);
        else if (void 0 !== AP.$items)
          for (const PP of AP.$items.keys()) RP(JP, PP)
      } else {
        const fP = PP.metadata;
        if (!fP) return;
        const sP = fP[YP] ?? -1,
          SP = fP[XP],
          GP = PP.encDescriptor.names;
        for (let PP = 0; PP <= sP; PP++) {
          const fP = GP[PP];
          if (void 0 === fP) continue;
          if (SP && SP.includes(PP)) continue;
          const sP = AP[fP];
          void 0 !== sP && null !== sP && RP(JP, PP)
        }
      }
    }

    function sR(PP, JP, RP, AP) {
      ! function(PP, JP, RP) {
        if (!JP) return;
        const AP = JP[zP],
          fP = !AP._isSchema;
        let sP;
        fP ? (JP = AP.parent, RP = AP.parentIndex, sP = JP?.[zP].metadata) : sP = AP.metadata;
        const SP = (sP?.[rP]?.includes(RP) ? hR : 0) | (sP?.[oP]?.includes(RP) ? aR : 0),
          GP = AP.flags & WR | SP,
          lP = PP.flags;
        PP.flags = lP | GP;
        GP & ~lP & aR && (PP.reset(), PP.unreliableRecorder?.reset());
        const wP = PP.root?.types;
        if (!wP?.hasFilters) return;
        const IP = sP?.[WP]?.includes(RP) ?? !1,
          gP = sP?.[NP]?.includes(RP) ?? !1,
          jP = AP.isFiltered || IP || gP;
        if (PP.isFiltered = jP, gP && !fP) {
          PP.isStreamCollection = !0;
          const JP = YJ(PP.ref);
          if (void 0 === JP.priority) {
            const PP = UJ.getStreamPriority(sP, RP);
            void 0 !== PP && (JP.priority = PP)
          }
          PP.root?.registerStream(PP.ref)
        }
        if (jP) {
          const JP = GR(PP);
          PP.isVisibilitySharedWithParent = AP.isFiltered && JP && !gP && (!IP || fP && sP[RP].tag !== yA)
        }
      }(PP, JP, RP), PP.isFullStateOnly || (PP.has() && PP.root?.enqueueChangeTree(PP), PP.unreliableRecorder?.has() && PP.root?.enqueueUnreliable(PP), PP.has() || PP.unreliableRecorder?.has() || PP.root?.enqueueChangeTree(PP))
    }

    function SR(PP) {
      const JP = PP.pendingFilterRefresh;
      for (let RP = 0; RP < JP.length; RP++) {
        const PP = JP[RP];
        0 !== (PP.flags & iR) && lR(PP)
      }
      JP.length = 0
    }

    function GR(PP) {
      return PP._isSchema || "string" !== typeof PP.refTarget[pP]
    }

    function lR(PP) {
      PP.flags &= ~iR;
      const JP = PP.root;
      if (void 0 === JP || void 0 === PP.parentRef) return;
      const RP = GR(PP);
      let AP = vR(PP, PP.parentRef, PP._parentIndex, RP);
      for (let sP = PP.extraParents; void 0 !== sP && AP !== jR; sP = sP.next) AP |= vR(PP, sP.ref, sP.index, RP);
      if (0 === AP) return;
      PP.isVisibilitySharedWithParent = 0 !== (AP & gR);
      const fP = 0 === (AP & IR);
      fP !== PP.isFiltered && (PP.isFiltered = fP, fP || PP.isFullStateOnly || (PP.forEachLiveWithCtx(PP, RR), PP.has() && JP.enqueueChangeTree(PP), PP.unreliableRecorder?.has() && JP.enqueueUnreliable(PP)), PP.forEachChildWithCtx(PP, yR))
    }
    const wR = 1,
      IR = 2,
      gR = 4,
      jR = wR | IR | gR;

    function vR(PP, JP, RP, AP) {
      const fP = JP[zP];
      if (fP.root !== PP.root || ! function(PP, JP, RP) {
          const AP = JP.refTarget;
          if (JP.isArray) {
            const JP = AP.items,
              fP = JP[RP];
            if (void 0 !== fP && fP[zP] === PP) return !0;
            for (let RP = 0, AP = JP.length; RP < AP; RP++) {
              const AP = JP[RP];
              if (void 0 !== AP && AP[zP] === PP) return !0
            }
            return !1
          }
          const fP = JP.getValue(RP);
          return void 0 !== fP && fP[zP] === PP
        }(PP, fP, RP)) return 0;
      fP.flags & iR && lR(fP);
      let sP = wR;
      if (fP._isSchema) {
        void 0 !== fP.encDescriptor.tags[RP] || fP.isFieldStream(RP) || (fP.isFiltered ? AP && (sP |= gR) : sP |= IR)
      } else if (fP.isFiltered) {
        if (AP && !fP.isStreamCollection) {
          const PP = fP.parent?.[zP];
          (PP?._isSchema ? PP.encDescriptor.tags[fP.parentIndex] : void 0) !== yA && (sP |= gR)
        }
      } else sP |= IR;
      return sP
    }
    const yR = (PP, JP, RP) => {
      lR(JP)
    };

    function zR(PP, JP, RP, AP) {
      if (PP.addParent(JP, AP), !RP) return;
      const fP = RP.add(PP);
      RP !== PP.root && (PP.root = RP, sR(PP, JP, AP));
      const sP = JP?.[zP];
      if (void 0 !== sP && void 0 !== sP.subscribedViews && void 0 !== JP[pP] && function(PP, JP, RP, AP) {
          const fP = PP.subscribedViews;
          if (void 0 === fP) return;
          const sP = PP.isStreamCollection,
            SP = sP ? PP.ref : void 0,
            GP = sP ? void 0 : RP[zP];
          for (let lP = 0, wP = fP.length; lP < wP; lP++) {
            let PP = fP[lP];
            for (; 0 !== PP;) {
              const RP = PP & -PP;
              PP ^= RP;
              const wP = 32 * lP + (31 - Math.clz32(RP)),
                IP = AP.activeViews.get(wP),
                gP = IP?.deref();
              void 0 !== gP ? sP ? rJ(SP, wP, JP) : void 0 !== GP && gP.markVisible(GP) : fP[lP] &= ~RP
            }
          }
        }(sP, AP, PP.ref, RP), fP) {
        let JP = HR[ZR];
        void 0 === JP && (JP = {
          parentRef: void 0,
          root: void 0
        }, HR[ZR] = JP), JP.parentRef = PP.ref, JP.root = RP, ZR++, xR(PP, JP, nR), ZR--
      }
    }

    function pR(PP, JP, RP) {
      PP(JP, RP)
    }

    function xR(PP, JP, RP) {
      const AP = PP.refTarget;
      if (AP[pP]) {
        if ("string" !== typeof AP[pP]) {
          const PP = AP.items;
          if (void 0 !== PP)
            for (let AP = 0, fP = PP.length; AP < fP; AP++) {
              const fP = PP[AP];
              fP && RP(JP, fP[zP], AP)
            } else {
              const PP = AP.$items,
                fP = AP._collectionIndexes;
              for (const AP of PP.keys()) {
                const sP = PP.get(AP);
                sP && RP(JP, sP[zP], fP?.[AP] ?? AP)
              }
            }
        }
      } else {
        const fP = PP.metadata,
          sP = fP?.[iP];
        if (!sP) return;
        const SP = PP.encDescriptor.names;
        for (let PP = 0, GP = sP.length; PP < GP; PP++) {
          const fP = sP[PP],
            GP = AP[SP[fP]];
          GP && RP(JP, GP[zP], fP)
        }
      }
    }

    function LR(PP, JP, RP) {
      JP.root !== PP ? JP.setRoot(PP) : PP.add(JP)
    }
    const HR = [];
    let ZR = 0;

    function nR(PP, JP, RP) {
      if (JP.root === PP.root) return PP.root.add(JP), void PP.root.moveNextToParent(JP);
      JP.setParent(PP.parentRef, PP.root, RP)
    }

    function DR(PP, JP, RP) {
      const AP = (3 & RP) << 3;
      return RP < 4 ? PP >>> AP & 255 : JP >>> AP & 255
    }
    const TR = (PP, JP, RP) => PP(JP, RP);
    const hR = 16,
      aR = 32,
      YR = 128,
      iR = 256,
      WR = hR | aR;
    class mR {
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
      set isFiltered(PP) {
        this.flags = PP ? 1 | this.flags : -2 & this.flags
      }
      get isVisibilitySharedWithParent() {
        return 0 !== (2 & this.flags)
      }
      set isVisibilitySharedWithParent(PP) {
        this.flags = PP ? 2 | this.flags : -3 & this.flags
      }
      get isNew() {
        return 0 !== (4 & this.flags)
      }
      set isNew(PP) {
        this.flags = PP ? 4 | this.flags : -5 & this.flags
      }
      get isUnreliable() {
        return 0 !== (8 & this.flags)
      }
      set isUnreliable(PP) {
        this.flags = PP ? 8 | this.flags : -9 & this.flags
      }
      get isPatchOnly() {
        return 0 !== (this.flags & hR)
      }
      set isPatchOnly(PP) {
        this.flags = PP ? this.flags | hR : this.flags & ~hR
      }
      get isFullStateOnly() {
        return 0 !== (this.flags & aR)
      }
      set isFullStateOnly(PP) {
        this.flags = PP ? this.flags | aR : this.flags & ~aR
      }
      get isStreamCollection() {
        return 0 !== (64 & this.flags)
      }
      set isStreamCollection(PP) {
        this.flags = PP ? 64 | this.flags : -65 & this.flags
      }
      get needsRestage() {
        return 0 !== (this.flags & YR)
      }
      set needsRestage(PP) {
        this.flags = PP ? this.flags | YR : -129 & this.flags
      }
      get hasFilteredFields() {
        return this.isFiltered || this.encDescriptor.hasAnyView
      }
      ensureUnreliableRecorder() {
        return void 0 === this.unreliableRecorder && (this.unreliableRecorder = this._isSchema ? new bJ(this.metadata?.[YP] ?? 0) : new VJ), this.unreliableRecorder
      }
      isFieldUnreliable(PP) {
        const JP = this.encDescriptor;
        return !!JP.hasAnyUnreliable && (PP < 32 ? 0 !== (JP.unreliableBitmask & 1 << PP) : UJ.hasUnreliableAtIndex(this.metadata, PP))
      }
      isFieldFullStateOnly(PP) {
        if (this.isFullStateOnly) return !0;
        const JP = this.encDescriptor;
        return !!JP.hasAnyFullStateOnly && (PP < 32 ? 0 !== (JP.fullStateOnlyBitmask & 1 << PP) : UJ.hasFullStateOnlyAtIndex(this.metadata, PP))
      }
      isFieldStream(PP) {
        const JP = this.encDescriptor;
        return !!JP.hasAnyStream && (PP < 32 ? 0 !== (JP.streamBitmask & 1 << PP) : UJ.hasStreamAtIndex(this.metadata, PP))
      }
      constructor(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : PP;
        this.ref = PP, this.refTarget = JP;
        const RP = PR(PP);
        this.encDescriptor = RP, this.metadata = RP.metadata;
        const AP = RP.isSchema;
        if (this._isSchema = AP, this.ops = void 0, this.collDirty = void 0, this.collPureOps = void 0, AP) {
          const PP = this.metadata?.[YP] ?? 0;
          PP > 7 && (this.ops = new Uint8Array(PP + 1))
        } else this.collDirty = new Map
      }
      _opAt(PP) {
        const JP = this.ops;
        if (void 0 !== JP) return JP[PP];
        const RP = (3 & PP) << 3;
        return PP < 4 ? this.opsLow >>> RP & 255 : this.opsHigh >>> RP & 255
      }
      _opPut(PP, JP) {
        const RP = this.ops;
        if (void 0 !== RP) return void(RP[PP] = JP);
        const AP = (3 & PP) << 3,
          fP = ~(255 << AP);
        PP < 4 ? this.opsLow = this.opsLow & fP | JP << AP : this.opsHigh = this.opsHigh & fP | JP << AP
      }
      _markDirty(PP) {
        PP < 32 ? this.dirtyLow |= 1 << PP : this.dirtyHigh |= 1 << PP - 32
      }
      record(PP, JP) {
        if (this._isSchema) {
          const RP = this._opAt(PP);
          0 === RP ? this._opPut(PP, JP) : (RP === fP.DELETE || RP === fP.ADD && JP === fP.DELETE_AND_ADD) && this._opPut(PP, fP.DELETE_AND_ADD), this._markDirty(PP)
        } else {
          const RP = this.collDirty,
            AP = RP.get(PP);
          let sP;
          sP = void 0 === AP ? JP : AP === fP.DELETE || AP === fP.ADD && JP === fP.DELETE_AND_ADD ? fP.DELETE_AND_ADD : AP, RP.set(PP, sP)
        }
      }
      recordDelete(PP, JP) {
        this._isSchema ? (this._opPut(PP, JP), this._markDirty(PP)) : this.collDirty.set(PP, JP)
      }
      recordRaw(PP, JP) {
        this._isSchema ? (this._opPut(PP, JP), this._markDirty(PP)) : this.collDirty.set(PP, JP)
      }
      recordPure(PP) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): pure operations are not supported");
        (this.collPureOps ??= []).push([this.collDirty.size, PP])
      }
      operationAt(PP) {
        if (this._isSchema) {
          const JP = this._opAt(PP);
          return 0 === JP ? void 0 : JP
        }
        return this.collDirty.get(PP)
      }
      setOperationAt(PP, JP) {
        if (this._isSchema) this._opPut(PP, JP);
        else {
          const RP = this.collDirty;
          RP.has(PP) && RP.set(PP, JP)
        }
      }
      forEach(PP) {
        this.forEachWithCtx(PP, TR)
      }
      forEachWithCtx(PP, JP) {
        if (this._isSchema) {
          let RP = this.dirtyLow,
            AP = this.dirtyHigh;
          const fP = this.ops;
          if (void 0 !== fP) {
            for (; 0 !== RP;) {
              const AP = RP & -RP,
                sP = 31 - Math.clz32(AP);
              RP ^= AP, JP(PP, sP, fP[sP])
            }
            for (; 0 !== AP;) {
              const RP = AP & -AP,
                sP = 31 - Math.clz32(RP) + 32;
              AP ^= RP, JP(PP, sP, fP[sP])
            }
          } else {
            const AP = this.opsLow,
              fP = this.opsHigh;
            for (; 0 !== RP;) {
              const sP = RP & -RP,
                SP = 31 - Math.clz32(sP);
              RP ^= sP, JP(PP, SP, DR(AP, fP, SP))
            }
          }
          return
        }
        const RP = this.collDirty,
          AP = this.collPureOps;
        if (void 0 !== AP && AP.length > 0) {
          let fP = 0,
            sP = 0;
          for (const [SP, GP] of RP) {
            for (; fP < AP.length && AP[fP][0] <= sP;) {
              const RP = AP[fP++][1];
              JP(PP, -RP, RP)
            }
            JP(PP, SP, GP), sP++
          }
          for (; fP < AP.length;) {
            const RP = AP[fP++][1];
            JP(PP, -RP, RP)
          }
        } else
          for (const [fP, sP] of RP) JP(PP, fP, sP)
      }
      size() {
        return this._isSchema ? EJ(this.dirtyLow) + EJ(this.dirtyHigh) : this.collDirty.size + (this.collPureOps?.length ?? 0)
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
      insertAt(PP, JP) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): insertAt is not supported");
        const RP = this.collDirty,
          AP = new Map,
          sP = !this.paused && !this.isFullStateOnly;
        if (PP > 0)
          for (const [fP, SP] of RP) fP < PP && AP.set(fP, SP);
        if (sP)
          for (let SP = 0; SP < JP; SP++) AP.set(PP + SP, fP.ADD);
        for (const [fP, SP] of RP) fP >= PP && AP.set(fP + JP, SP);
        this.collDirty = AP, sP && this.root?.enqueueChangeTree(this)
      }
      removeAt(PP, JP) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): removeAt is not supported");
        const RP = this.collDirty,
          AP = PP + JP;
        let fP = !1;
        for (const SP of RP.keys())
          if (SP >= AP) {
            fP = !0;
            break
          } if (!fP) {
          for (let JP = PP; JP < AP; JP++) RP.delete(JP);
          return
        }
        const sP = new Map;
        for (const [SP, GP] of RP) SP < PP ? sP.set(SP, GP) : SP >= AP && sP.set(SP - JP, GP);
        this.collDirty = sP
      }
      unshift(PP) {
        this.insertAt(0, PP)
      }
      setRoot(PP) {
        ! function(PP, JP) {
          PP.root = JP;
          const RP = JP.add(PP);
          sR(PP, PP.parent, PP.parentIndex), RP && xR(PP, JP, LR)
        }(this, PP)
      }
      setParent(PP, JP, RP) {
        zR(this, PP, JP, RP)
      }
      forEachChild(PP) {
        xR(this, PP, pR)
      }
      forEachChildWithCtx(PP, JP) {
        xR(this, PP, JP)
      }
      forEachLive(PP) {
        fR(this, PP, AR)
      }
      forEachLiveWithCtx(PP, JP) {
        fR(this, PP, JP)
      }
      operation(PP) {
        this.paused || this.isFullStateOnly || (this.recordPure(PP), this.root?.enqueueChangeTree(this))
      }
      _routeAndRecord(PP, JP, RP) {
        if (!this.paused && !this.isFieldFullStateOnly(PP)) {
          if (this.isFieldUnreliable(PP) && !this.isNew) {
            const AP = this.ensureUnreliableRecorder();
            return RP ? AP.recordRaw(PP, JP) : AP.record(PP, JP), void this.root?.enqueueUnreliable(this)
          }
          RP ? this.recordRaw(PP, JP) : this.record(PP, JP), this.root?.enqueueChangeTree(this)
        }
      }
      change(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : fP.ADD;
        this._routeAndRecord(PP, JP, !1)
      }
      indexedOperation(PP, JP) {
        this._routeAndRecord(PP, JP, !0)
      }
      getChange(PP) {
        return this.operationAt(PP)
      }
      pause() {
        this.paused = !0
      }
      resume() {
        this.paused = !1
      }
      untracked(PP) {
        const JP = this.paused;
        this.paused = !0;
        try {
          return PP()
        } finally {
          this.paused = JP
        }
      }
      markDirty(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : fP.ADD;
        const RP = this.paused;
        this.paused = !1;
        try {
          this.change(PP, JP)
        } finally {
          this.paused = RP
        }
      }
      getValue(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.refTarget[jP](PP, JP)
      }
      delete(PP, JP) {
        if (void 0 === PP) {
          try {
            throw new Error(`@colyseus/schema ${this.ref.constructor.name}: trying to delete non-existing index '${PP}'`)
          } catch (sf) {
            console.warn(sf)
          }
          return
        }
        if (this.paused || this.isFieldFullStateOnly(PP)) return this.getValue(PP);
        const RP = this.isFieldUnreliable(PP) && !this.isNew;
        RP ? this.ensureUnreliableRecorder().recordDelete(PP, JP ?? fP.DELETE) : this.recordDelete(PP, JP ?? fP.DELETE);
        const AP = this.getValue(PP);
        return AP && AP[zP] && this.root?.remove(AP[zP]), RP ? this.root?.enqueueUnreliable(this) : this.root?.enqueueChangeTree(this), AP
      }
      endEncode() {
        this.reset(), this.changesNode = void 0, this._isSchema || this.refTarget[LP]?.(), this.isNew = !1
      }
      endEncodeUnreliable() {
        this.unreliableRecorder?.reset(), this.unreliableChangesNode = void 0, this._isSchema || this.refTarget[LP]?.()
      }
      discard() {
        this._isSchema || this.refTarget[LP]?.(), this.reset(), this.unreliableRecorder?.reset()
      }
      discardAll() {
        const PP = PP => {
          if (PP < 0) return;
          const JP = this.getValue(PP);
          JP && JP[zP] && JP[zP].discardAll()
        };
        this.forEach(PP), this.unreliableRecorder?.forEach(PP), this.discard()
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
      addParent(PP, JP) {
        ! function(PP, JP, RP) {
          if (PP.parentRef) {
            if (PP.parentRef[zP] === JP[zP]) return void(PP._parentIndex = RP);
            if (JR(PP, ((PP, RP) => PP[zP] === JP[zP]))) return void(PP._parentIndex = RP)
          }
          void 0 === PP.parentRef ? (PP.parentRef = JP, PP._parentIndex = RP) : (PP.extraParents = {
            ref: PP.parentRef,
            index: PP._parentIndex,
            next: PP.extraParents
          }, PP.parentRef = JP, PP._parentIndex = RP)
        }(this, PP, JP)
      }
      setParentIndex(PP, JP) {
        ! function(PP, JP, RP) {
          if (void 0 !== PP.extraParents)
            if (PP.parentRef[zP] !== JP[zP]) {
              for (let AP = PP.extraParents; void 0 !== AP; AP = AP.next)
                if (AP.ref[zP] === JP[zP]) return void(AP.index = RP)
            } else PP._parentIndex = RP;
          else PP._parentIndex = RP
        }(this, PP, JP)
      }
      removeParent() {
        return function(PP, JP) {
          if (PP.parentRef && PP.parentRef[zP] === JP[zP]) return PP.extraParents ? (PP.parentRef = PP.extraParents.ref, PP._parentIndex = PP.extraParents.index, PP.extraParents = PP.extraParents.next) : (PP.parentRef = void 0, PP._parentIndex = void 0), !0;
          let RP = PP.extraParents,
            AP = null;
          for (; RP;) {
            if (RP.ref[zP] === JP[zP]) return AP ? AP.next = RP.next : PP.extraParents = RP.next, !0;
            AP = RP, RP = RP.next
          }
          return void 0 === PP.parentRef
        }(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.parent)
      }
      findParent(PP) {
        return function(PP, JP) {
          if (void 0 !== PP.parentRef && JP(PP.parentRef, PP._parentIndex)) return {
            ref: PP.parentRef,
            index: PP._parentIndex
          };
          for (let RP = PP.extraParents; void 0 !== RP; RP = RP.next)
            if (JP(RP.ref, RP.index)) return {
              ref: RP.ref,
              index: RP.index
            }
        }(this, PP)
      }
      hasParent(PP) {
        return JR(this, PP)
      }
      indexInParent(PP) {
        return function(PP, JP) {
          if (PP.parentRef && PP.parentRef[zP] === JP[zP]) return PP._parentIndex;
          for (let RP = PP.extraParents; void 0 !== RP; RP = RP.next)
            if (RP.ref[zP] === JP[zP]) return RP.index
        }(this, PP)
      }
      getAllParents() {
        return function(PP) {
          const JP = [];
          PP.parentRef && JP.push({
            ref: PP.parentRef,
            index: PP._parentIndex
          });
          let RP = PP.extraParents;
          for (; RP;) JP.push({
            ref: RP.ref,
            index: RP.index
          }), RP = RP.next;
          return JP
        }(this)
      }
    }
    class OR {
      ref;
      root = void 0;
      parentRef = void 0;
      paused = !1;
      isNew = !1;
      flags = 0;
      constructor(PP) {
        this.ref = PP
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
      untracked(PP) {
        return PP()
      }
      markDirty() {}
      forEachChild(PP) {
        const JP = this.ref;
        if (JP[pP]) {
          if ("string" !== typeof JP[pP])
            for (const [RP, AP] of JP.entries()) AP && PP(AP[zP], JP._collectionIndexes?.[RP] ?? RP);
          return
        }
        const RP = JP.constructor,
          AP = RP?.[Symbol.metadata];
        if (!AP) return;
        const fP = AP[iP] ?? [];
        for (let sP = 0; sP < fP.length; sP++) {
          const RP = fP[sP],
            SP = JP[AP[RP].name];
          SP && PP(SP[zP], RP)
        }
      }
      forEachChildWithCtx(PP, JP) {
        this.forEachChild(((RP, AP) => JP(PP, RP, AP)))
      }
      forEachLive() {}
      forEachLiveWithCtx() {}
      forEach() {}
    }

    function rR(PP) {
      let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : PP;
      var RP;
      Object.defineProperty(PP, zP, {
        value: (RP = JP, new OR(RP)),
        enumerable: !1,
        writable: !0
      })
    }

    function XR(PP, JP, RP, AP, sP, SP, lP) {
      void 0 !== lP ? lP(JP, AP, SP) : "string" === typeof RP ? JJ[RP]?.(JP, AP, SP) : null != RP[Symbol.metadata] ? (JJ.number(JP, AP[GP], SP), (sP & fP.ADD) === fP.ADD && PP.tryEncodeTypeId(JP, RP, AP.constructor, SP)) : JJ.number(JP, AP[GP], SP)
    }
    const oR = function(PP, JP, RP, AP, sP, SP, GP, lP) {
        if (JP[SP.offset++] = 255 & (AP | sP), sP === fP.DELETE) return;
        const wP = RP.encDescriptor,
          IP = RP.ref,
          gP = IP[nP][AP] ?? IP[wP.names[AP]];
        XR(PP, JP, wP.types[AP], gP, sP, SP, wP.encoders[AP])
      },
      NR = function(PP, JP, RP, AP, sP, SP) {
        if (JP[SP.offset++] = 255 & sP, JJ.number(JP, AP, SP), sP === fP.DELETE) return;
        const GP = RP.ref;
        if ((sP & fP.ADD) === fP.ADD) {
          const PP = GP.$indexes.get(AP);
          JJ.string(JP, PP, SP)
        }
        XR(PP, JP, GP[pP], GP[jP](AP), sP, SP)
      },
      cR = function(PP, JP, RP, AP, sP, SP) {
        if (JP[SP.offset++] = 255 & sP, JJ.number(JP, AP, SP), sP === fP.DELETE) return;
        const GP = RP.ref;
        XR(PP, JP, GP[pP], GP[jP](AP), sP, SP)
      },
      FR = function(PP, JP, RP, AP, sP, SP) {
        const GP = RP.ref;
        (sP & fP.ADD) === fP.ADD && "function" === typeof GP.set ? NR(PP, JP, RP, AP, sP, SP) : cR(PP, JP, RP, AP, sP, SP)
      },
      kR = function(PP, JP, RP, AP, sP, SP, lP, wP) {
        const IP = RP.refTarget,
          gP = IP[pP],
          vP = "string" !== typeof gP;
        let yP;
        if (wP && RP.isFiltered && vP) {
          const PP = IP.tmpItems[AP];
          if (!PP) return;
          if (yP = PP[GP], sP === fP.DELETE) sP = fP.DELETE_BY_REFID;
          else if ((sP & fP.ADD) === fP.ADD) sP = fP.ADD_BY_REFID;
          else if ((sP & fP.MOVE) === fP.MOVE) return
        } else if (sP === fP.DELETE && vP) {
          const PP = IP.tmpItems[AP];
          if (!PP) return;
          yP = PP[GP], sP = fP.DELETE_BY_REFID
        } else yP = AP;
        if (JP[SP.offset++] = 255 & sP, JJ.number(JP, yP, SP), sP === fP.DELETE || sP === fP.DELETE_BY_REFID) return;
        XR(PP, JP, gP, IP[jP](AP, lP), sP, SP)
      };

    function qR(PP, JP, RP, AP, sP, SP, lP) {
      const wP = PP.resyncVisited;
      let IP = wP.get(PP.currentRefId);
      if (void 0 === IP && wP.set(PP.currentRefId, IP = new Set), IP.add(AP), void 0 !== sP && RP === fP.ADD && sP !== SP) {
        const RP = sP[GP];
        void 0 !== RP && (PP.root.removeRef(RP), lP?.push({
          ref: JP,
          refId: PP.currentRefId,
          op: fP.DELETE,
          dynamicIndex: AP,
          value: void 0,
          previousValue: sP
        }))
      }
    }

    function eR(PP, JP, RP, AP) {
      const fP = JP[GP];
      if (void 0 === fP || RP.has(fP)) return;
      RP.add(fP);
      const sP = JP.constructor[Symbol.metadata],
        SP = sP?.[iP];
      if (void 0 === SP) return;
      const lP = sP[rP];
      for (let GP = 0; GP < SP.length; GP++) {
        const fP = SP[GP];
        if (void 0 !== lP && lP.includes(fP)) continue;
        const wP = sP[fP],
          IP = JP[wP.name];
        IP && (WA.is(wP.type) ? eR(PP, IP, RP, AP) : dR(PP, IP, RP, AP))
      }
    }

    function dR(PP, JP, RP, AP) {
      const sP = JP[xP] ?? JP,
        SP = sP[GP];
      if (void 0 === SP || RP.has(SP)) return;
      RP.add(SP);
      const lP = PP.resyncVisited.get(SP);
      if (void 0 === lP) return;
      const wP = PP.root;
      sP[yP](lP, ((PP, RP) => {
        AP?.push({
          ref: JP,
          refId: SP,
          op: fP.DELETE,
          dynamicIndex: RP,
          value: void 0,
          previousValue: PP
        });
        const sP = PP?.[GP];
        void 0 !== sP && wP.removeRef(sP)
      }), (JP => {
        WA.isSchema(JP) && eR(PP, JP, RP, AP)
      }))
    }
    const KR = 1,
      BR = 2,
      QR = 3,
      CR = 4,
      MR = 5;

    function UR(PP, JP, RP, AP, sP, SP, lP, wP, IP) {
      const gP = PP.root;
      let jP;
      if ((JP & fP.DELETE) === fP.DELETE) {
        const PP = sP?.[GP];
        void 0 !== PP && gP.removeRef(PP), JP !== fP.DELETE_AND_ADD && RP[vP](AP), jP = void 0
      }
      if (JP === fP.DELETE);
      else if ("string" === typeof SP) jP = HJ[SP](lP, wP);
      else if (cJ(SP)) jP = function(PP, JP, RP) {
        return kJ(PP, (0, HJ[PP.wire])(JP, RP))
      }(SP.quantized, lP, wP);
      else if (WA.is(SP)) {
        const RP = HJ.number(lP, wP);
        if (jP = gP.refs.get(RP), (JP & fP.ADD) === fP.ADD) {
          const AP = PP.getInstanceType(lP, wP, SP);
          jP || (jP = PP.createInstanceOfType(AP)), gP.addRef(RP, jP, jP !== sP || JP === fP.DELETE_AND_ADD && jP === sP)
        }
      } else {
        const RP = (yP = Object.keys(SP)[0], ZJ[yP]),
          AP = HJ.number(lP, wP);
        null !== PP.resyncVisited && function(PP, JP) {
          const RP = PP.resyncVisited;
          RP.has(JP) || RP.set(JP, new Set)
        }(PP, AP);
        const vP = gP.refs.has(AP) ? sP || gP.refs.get(AP) : RP.constructor.initializeForDecoder();
        if (jP = vP.clone(!0), jP[pP] = Object.values(SP)[0], sP) {
          let PP = sP[GP];
          if (void 0 !== PP && AP !== PP) {
            (JP & fP.DELETE) !== fP.DELETE && gP.removeRef(PP);
            const RP = sP.entries();
            let AP;
            for (;
              (AP = RP.next()) && !AP.done;) {
              const [JP, RP] = AP.value;
              "object" === typeof RP && (PP = RP[GP]), IP?.push({
                ref: sP,
                refId: PP,
                op: fP.DELETE,
                field: JP,
                value: void 0,
                previousValue: RP
              })
            }
          }
        }
        gP.addRef(AP, jP, vP !== sP || JP === fP.DELETE_AND_ADD && vP === sP)
      }
      var yP;
      return jP
    }
    const tR = function(PP, JP, RP, AP, fP) {
        const sP = JP[RP.offset++],
          SP = AP.constructor[Symbol.metadata],
          GP = sP >> 6 << 6,
          lP = sP % (GP || 255),
          wP = SP[lP];
        if (void 0 === wP) return console.warn("@colyseus/schema: field not defined at", {
          index: lP,
          ref: AP.constructor.name,
          metadata: SP
        }), -1;
        const IP = !0 === wP.deprecated,
          gP = IP ? void 0 : AP[jP](lP),
          vP = UR(PP, GP, AP, lP, gP, wP.type, JP, RP, fP);
        IP || (null !== vP && void 0 !== vP && (AP[wP.name] = vP), gP !== vP && fP?.push({
          ref: AP,
          refId: PP.currentRefId,
          op: GP,
          field: wP.name,
          value: vP,
          previousValue: gP
        }))
      },
      bR = function(PP, JP, RP, AP, sP) {
        const SP = AP[xP] ?? AP,
          GP = JP[RP.offset++];
        if (GP === fP.CLEAR) return PP.removeChildRefs(SP, sP), void SP.clear();
        const lP = HJ.number(JP, RP),
          wP = SP[pP],
          IP = SP.constructor.COLLECTION_KIND;
        let gP;
        (GP & fP.ADD) === fP.ADD ? IP === KR ? (gP = HJ.string(JP, RP), SP.setIndex(lP, gP)) : gP = lP : gP = SP.getIndex(lP);
        const vP = SP[jP](lP),
          yP = UR(PP, GP, AP, lP, vP, wP, JP, RP, sP);
        if (null !== PP.resyncVisited && qR(PP, AP, GP, gP, vP, yP, sP), null !== yP && void 0 !== yP) switch (IP) {
          case KR:
            SP.$items.set(gP, yP);
            break;
          case BR:
            SP.$setAt(lP, yP, null !== PP.resyncVisited && GP === fP.ADD ? fP.REPLACE : GP);
            break;
          case QR:
          case CR:
          case MR:
            SP.$items.has(lP) || (SP.$items.set(lP, yP), "number" === typeof SP.$refId && lP >= SP.$refId && (SP.$refId = lP + 1));
            break;
          default:
            console.warn(`@colyseus/schema: missing COLLECTION_KIND on ${SP.constructor?.name} \u2014 item at index ${lP} was not stored.`)
        }
        vP !== yP && sP?.push({
          ref: AP,
          refId: PP.currentRefId,
          op: GP,
          dynamicIndex: gP,
          value: yP,
          previousValue: vP
        })
      },
      VR = function(PP, JP, RP, AP, sP) {
        const SP = AP[xP] ?? AP;
        let GP, lP = JP[RP.offset++];
        if (lP === fP.CLEAR) return PP.removeChildRefs(SP, sP), void SP.clear();
        if (lP === fP.REVERSE) return void SP.items.reverse();
        if (lP === fP.DELETE_BY_REFID) {
          const lP = HJ.number(JP, RP),
            wP = PP.root.refs.get(lP);
          if (void 0 === wP) return;
          if (PP.root.removeRef(lP), GP = SP.findIndex((PP => PP === wP)), -1 === GP) return;
          return SP[vP](GP), void sP?.push({
            ref: AP,
            refId: PP.currentRefId,
            op: fP.DELETE,
            dynamicIndex: GP,
            value: void 0,
            previousValue: wP
          })
        }
        if (lP === fP.ADD_BY_REFID) {
          const AP = HJ.number(JP, RP),
            fP = PP.root.refs.get(AP);
          fP && (GP = SP.findIndex((PP => PP === fP))), -1 !== GP && void 0 !== GP || (GP = SP.length)
        } else GP = HJ.number(JP, RP);
        const wP = SP[pP];
        let IP = GP;
        const gP = SP.items[GP],
          jP = UR(PP, lP, AP, GP, gP, wP, JP, RP, sP);
        null !== PP.resyncVisited && qR(PP, AP, lP, GP, gP, jP, sP), null !== jP && void 0 !== jP && jP !== gP && SP.$setAt(GP, jP, null !== PP.resyncVisited && lP === fP.ADD ? fP.REPLACE : lP), gP !== jP && sP?.push({
          ref: AP,
          refId: PP.currentRefId,
          op: lP,
          dynamicIndex: IP,
          value: jP,
          previousValue: gP
        })
      };
    class ER extends Error {}

    function uR(PP, JP, RP, AP) {
      if (!(PP instanceof JP)) throw new ER(`a '${JP.name}' was expected, but '${PP&&PP.constructor.name}' was provided in ${RP.constructor.name}#${AP}`)
    }
    const PA = (PP, JP) => {
        const RP = PP.toString(),
          AP = JP.toString();
        return RP < AP ? -1 : RP > AP ? 1 : 0
      },
      JA = {
        get: (PP, JP) => "symbol" === typeof JP || isNaN(JP) ? Reflect.get(PP, JP) : PP.items[JP],
        set: (PP, JP, RP) => {
          if ("symbol" !== typeof JP && !isNaN(JP)) {
            if (void 0 === RP || null === RP) PP.$deleteAt(JP);
            else {
              let AP;
              if (RP[zP]) {
                uR(RP, PP[pP], PP, JP);
                const sP = PP.items[JP];
                PP.isMovingItems ? (AP = PP.$wireIndex(Number(JP)), void 0 !== sP ? RP[zP].isNew ? PP[zP].indexedOperation(AP, fP.MOVE_AND_ADD) : (PP[zP].getChange(AP) & fP.DELETE) === fP.DELETE ? PP[zP].indexedOperation(AP, fP.DELETE_AND_MOVE) : PP[zP].indexedOperation(AP, fP.MOVE) : RP[zP].isNew && PP[zP].indexedOperation(AP, fP.ADD), RP[zP].setParent(PP, PP[zP].root, AP)) : AP = PP.$changeAt(Number(JP), RP), void 0 !== sP && sP[zP].root?.remove(sP[zP])
              } else AP = PP.$changeAt(Number(JP), RP);
              PP.items[JP] = RP, void 0 !== AP && (PP.tmpItems[AP] = RP)
            }
            return !0
          }
          return Reflect.set(PP, JP, RP)
        },
        deleteProperty: (PP, JP) => ("number" === typeof JP ? PP.$deleteAt(JP) : delete PP[JP], !0),
        has: (PP, JP) => "symbol" === typeof JP || isNaN(Number(JP)) ? Reflect.has(PP, JP) : Reflect.has(PP.items, JP)
      };
    class RA {
      [zP];
      [GP];
      [xP];
      [pP];
      items = [];
      tmpItems = [];
      deletedIndexes = [];
      isMovingItems = !1;
      _needsCompaction = !1;
      static[wP] = kR;
      static[IP] = VR;
      static COLLECTION_KIND = BR;
      static[gP](PP, JP, RP) {
        if (!RP) return !0;
        const AP = PP[xP] ?? PP;
        return "string" === typeof AP[pP] || RP.isChangeTreeVisible(AP.tmpItems[JP]?.[zP])
      }
      static is(PP) {
        return Array.isArray(PP) || void 0 !== PP.array
      }
      static from(PP) {
        return new RA(...Array.from(PP))
      }
      constructor() {
        this[pP] = void 0, this[xP] = this;
        const PP = new Proxy(this, JA);
        return Object.defineProperty(this, zP, {
          value: new mR(PP, this),
          enumerable: !1,
          writable: !0
        }), arguments.length > 0 && this.push(...arguments), PP
      }
      static initializeForDecoder() {
        const PP = Object.create(RA.prototype);
        PP.items = [], PP.isMovingItems = !1, PP._needsCompaction = !1, PP[pP] = void 0, PP[xP] = PP;
        const JP = new Proxy(PP, JA);
        return rR(PP, JP), JP
      }
      set length(PP) {
        0 === PP ? this.clear() : PP < this.items.length ? this.splice(PP, this.length - PP) : console.warn("ArraySchema: can't set .length to a higher value than its length.")
      }
      get length() {
        return this.items.length
      }
      pauseTracking() {
        this[zP].pause()
      }
      resumeTracking() {
        this[zP].resume()
      }
      untracked(PP) {
        return this[zP].untracked(PP)
      }
      get isTrackingPaused() {
        return this[zP].paused
      }
      push() {
        const PP = this[xP],
          JP = PP.items,
          RP = PP.tmpItems,
          AP = PP[zP],
          sP = PP[pP];
        let SP = RP.length;
        for (let GP = 0, lP = arguments.length; GP < lP; GP++, SP++) {
          const lP = GP < 0 || arguments.length <= GP ? void 0 : arguments[GP];
          if (void 0 === lP || null === lP) return;
          "object" === typeof lP && sP && uR(lP, sP, PP, GP), AP.indexedOperation(SP, fP.ADD), JP.push(lP), RP.push(lP), lP[zP]?.setParent(this, AP.root, SP)
        }
        return SP
      }
      pop() {
        const PP = this[xP],
          JP = PP.tmpItems,
          RP = PP.deletedIndexes;
        let AP = -1;
        for (let sP = JP.length - 1; sP >= 0; sP--)
          if (!0 !== RP[sP]) {
            AP = sP;
            break
          } if (AP < 0) return;
        const fP = PP.$isUnsentAdd(AP);
        return PP[zP].delete(AP), fP ? PP.$cancelAdd(AP) : RP[AP] = !0, PP.items.pop()
      }
      at(PP) {
        return PP < 0 && (PP += this.length), this.items[PP]
      }
      $wireIndex(PP) {
        const JP = this.deletedIndexes;
        if (0 === JP.length) return PP;
        const RP = this.tmpItems;
        let AP = 0;
        for (let fP = 0; fP < RP.length; fP++)
          if (!0 !== JP[fP]) {
            if (AP === PP) return fP;
            AP++
          } return RP.length + (PP - AP)
      }
      $isUnsentAdd(PP) {
        const JP = this[zP];
        return 0 === (576 & JP.flags) && !JP.paused && "string" !== typeof this[pP] && JP.operationAt(PP) === fP.ADD
      }
      $cancelAdd(PP) {
        let JP = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const RP = this[zP],
          AP = this.tmpItems[PP];
        this.tmpItems.splice(PP, 1), this.deletedIndexes.length > 0 && this.deletedIndexes.splice(PP, 1), RP.removeAt(PP, 1);
        const fP = AP?.[zP];
        void 0 !== fP && void 0 === fP.root && fP.removeParent(this), JP && this.$reindexChildren(PP)
      }
      $reindexChildren(PP, JP) {
        if (!this[zP].hasFilteredFields) return;
        if ("string" === typeof this[pP]) return;
        const RP = this.tmpItems,
          AP = RP.length;
        if (void 0 !== JP)
          for (; PP < AP && RP[PP] === JP[PP];) PP++;
        for (let fP = PP; fP < AP; fP++) RP[fP]?.[zP]?.setParentIndex(this, fP)
      }
      $changeAt(PP, JP) {
        if (void 0 === JP || null === JP) return void console.error("ArraySchema items cannot be null nor undefined; Use `splice(index, 1)` instead.");
        if (this.items[PP] === JP) return;
        const RP = void 0 !== this.items[PP] ? "object" === typeof JP ? fP.DELETE_AND_ADD : fP.REPLACE : fP.ADD,
          AP = this.$wireIndex(PP),
          sP = this[zP];
        return sP.change(AP, RP), JP[zP]?.setParent(this, sP.root, AP), AP
      }
      $deleteAt(PP, JP) {
        this[zP].delete(this.$wireIndex(PP), JP)
      }
      $setAt(PP, JP, RP) {
        RP === fP.ADD && void 0 !== this.items[PP] ? this.items.splice(PP, 0, JP) : RP === fP.DELETE_AND_MOVE ? (this.items.splice(PP, 1), this.items[PP] = JP) : (PP > this.items.length && (this._needsCompaction = !0), this.items[PP] = JP)
      }
      clear() {
        const PP = this[xP];
        if (0 === PP.items.length) return;
        const JP = PP[zP];
        JP.forEachChild(((PP, RP) => {
          JP.root?.remove(PP)
        })), JP.discard(), JP.operation(fP.CLEAR), PP.items.length = 0, PP.tmpItems.length = 0
      } [HP]() {
        const PP = this[xP] ?? this,
          JP = PP[zP];
        if (JP.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed ArraySchema (pooling not supported).");
        const RP = PP.items;
        for (let AP = 0; AP < RP.length; AP++) RP[AP]?.[HP]?.();
        PP.items.length = 0, PP.tmpItems.length = 0, PP.deletedIndexes.length = 0, JP.recycle(), PP[GP] = void 0
      }
      concat() {
        return new RA(...this.items.concat(...arguments))
      }
      join(PP) {
        return this.items.join(PP)
      }
      reverse() {
        const PP = this[xP],
          JP = PP[zP];
        if (JP.has() || PP.deletedIndexes.length > 0) {
          const JP = PP.items.slice().reverse();
          return this.clear(), this.push(...JP), this
        }
        return JP.operation(fP.REVERSE), PP.items.reverse(), PP.tmpItems.reverse(), PP.$reindexChildren(0), this
      }
      shift() {
        const PP = this[xP],
          JP = PP.items;
        if (0 === JP.length) return;
        const RP = PP[zP],
          AP = PP.deletedIndexes;
        let sP = 0;
        for (; !0 === AP[sP];) sP++;
        const SP = PP.$isUnsentAdd(sP);
        return RP.delete(sP, fP.DELETE), SP ? PP.$cancelAdd(sP) : AP[sP] = !0, JP.shift()
      }
      slice(PP, JP) {
        const RP = new RA;
        return RP.push(...this.items.slice(PP, JP)), RP
      }
      sort() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : PA;
        const JP = this[xP];
        JP.isMovingItems = !0;
        const RP = JP[zP];
        return JP.items.sort(PP).forEach(((PP, JP) => RP.change(JP, fP.REPLACE))), JP.tmpItems.sort(PP), JP.$reindexChildren(0), JP.isMovingItems = !1, this
      }
      splice(PP, JP) {
        const RP = this[xP],
          AP = RP[zP],
          sP = RP.items,
          SP = RP.tmpItems,
          GP = RP.deletedIndexes,
          lP = sP.length,
          wP = SP.length;
        for (var IP = arguments.length, gP = new Array(IP > 2 ? IP - 2 : 0), jP = 2; jP < IP; jP++) gP[jP - 2] = arguments[jP];
        const vP = gP.length,
          yP = [];
        for (let fP = 0; fP < wP; fP++) !0 !== GP[fP] && yP.push(fP);
        let pP;
        if (lP > PP) {
          void 0 === JP && (JP = lP - PP);
          for (let sP = PP; sP < PP + JP; sP++) {
            const PP = yP[sP],
              JP = RP.$isUnsentAdd(PP);
            AP.delete(PP, fP.DELETE), JP ? (pP ??= []).push(PP) : GP[PP] = !0
          }
        } else JP = 0;
        if (vP > 0) {
          const sP = yP[PP] ?? lP,
            wP = Math.min(vP, JP);
          for (let PP = 0; PP < wP; PP++) {
            const JP = sP + PP;
            let RP;
            const lP = void 0 !== pP ? pP.indexOf(JP) : -1; - 1 !== lP ? (pP.splice(lP, 1), RP = fP.ADD) : RP = GP[JP] ? fP.DELETE_AND_ADD : fP.ADD, AP.indexedOperation(JP, RP), SP[JP] = gP[PP], GP[JP] = !1, gP[PP][zP]?.setParent(this, AP.root, JP)
          }
          const IP = vP - wP;
          if (IP > 0) {
            const PP = sP + wP;
            AP.insertAt(PP, IP);
            for (let JP = 0; JP < IP; JP++) gP[wP + JP][zP]?.setParent(this, AP.root, PP + JP);
            GP.length > 0 && GP.splice(PP, 0, ...new Array(IP).fill(!1)), SP.splice(PP, 0, ...gP.slice(wP)), RP.$reindexChildren(PP + IP)
          }
        }
        if (void 0 !== pP && pP.length > 0) {
          for (let PP = pP.length - 1; PP >= 0; PP--) RP.$cancelAdd(pP[PP], !1);
          RP.$reindexChildren(pP[0])
        }
        return AP.root?.enqueueChangeTree(AP), sP.splice(PP, JP, ...gP)
      }
      unshift() {
        const PP = this[xP],
          JP = PP[zP];
        JP.unshift(arguments.length);
        for (let AP = 0; AP < arguments.length; AP++)(AP < 0 || arguments.length <= AP ? void 0 : arguments[AP])?.[zP]?.setParent(this, JP.root, AP);
        const RP = PP.deletedIndexes;
        return RP.length > 0 && RP.unshift(...new Array(arguments.length).fill(!1)), PP.tmpItems.unshift(...arguments), PP.$reindexChildren(arguments.length), PP.items.unshift(...arguments)
      }
      indexOf(PP, JP) {
        return this.items.indexOf(PP, JP)
      }
      lastIndexOf(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length - 1;
        return this.items.lastIndexOf(PP, JP)
      }
      every(PP, JP) {
        return this.items.every(PP, JP)
      }
      some(PP, JP) {
        return this.items.some(PP, JP)
      }
      forEach(PP, JP) {
        return this.items.forEach(PP, JP)
      }
      map(PP, JP) {
        return this.items.map(PP, JP)
      }
      filter(PP, JP) {
        return this.items.filter(PP, JP)
      }
      reduce(PP, JP) {
        return this.items.reduce.apply(this.items, arguments)
      }
      reduceRight(PP, JP) {
        return this.items.reduceRight.apply(this.items, arguments)
      }
      find(PP, JP) {
        return this.items.find(PP, JP)
      }
      findIndex(PP, JP) {
        return this.items.findIndex(PP, JP)
      }
      fill(PP, JP, RP) {
        throw new Error("ArraySchema#fill() not implemented")
      }
      copyWithin(PP, JP, RP) {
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
        return RA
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
      includes(PP, JP) {
        return this.items.includes(PP, JP)
      }
      flatMap(PP, JP) {
        throw new Error("ArraySchema#flatMap() is not supported.")
      }
      flat(PP) {
        throw new Error("ArraySchema#flat() is not supported.")
      }
      findLast() {
        return this.items.findLast.apply(this.items, arguments)
      }
      findLastIndex() {
        for (var PP = arguments.length, JP = new Array(PP), RP = 0; RP < PP; RP++) JP[RP] = arguments[RP];
        return this.items.findLastIndex.apply(this.items, arguments)
      }
      with(PP, JP) {
        const RP = this.items.slice();
        return PP < 0 && (PP += this.length), RP[PP] = JP, new RA(...RP)
      }
      toReversed() {
        return this.items.slice().reverse()
      }
      toSorted(PP) {
        return this.items.slice().sort(PP)
      }
      toSpliced(PP, JP) {
        for (var RP = arguments.length, AP = new Array(RP > 2 ? RP - 2 : 0), fP = 2; fP < RP; fP++) AP[fP - 2] = arguments[fP];
        const sP = this.items.slice();
        return sP.splice.apply(sP, arguments), sP
      }
      shuffle() {
        return this.move((PP => {
          let JP = this.items.length;
          for (; 0 != JP;) {
            let PP = Math.floor(Math.random() * JP);
            JP--, [this[JP], this[PP]] = [this[PP], this[JP]]
          }
        }))
      }
      move(PP) {
        return this.isMovingItems = !0, PP(this), this.isMovingItems = !1, this
      } [jP](PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const RP = this[xP] ?? this;
        return JP || RP.deletedIndexes[PP] ? RP.items[PP] : RP.tmpItems[PP] || RP.items[PP]
      } [vP](PP) {
        const JP = this[xP] ?? this;
        JP.items[PP] = void 0, JP._needsCompaction = !0
      } [LP]() {
        const PP = this.tmpItems;
        this.tmpItems = this.items.slice(), this.deletedIndexes.length > 0 && (this.$reindexChildren(0, PP), this.deletedIndexes.length = 0)
      } [ZP]() {
        const PP = this[xP] ?? this;
        PP._needsCompaction && (PP._needsCompaction = !1, PP.items = PP.items.filter((PP => void 0 !== PP)))
      } [yP](PP, JP, RP) {
        const AP = this[xP] ?? this,
          fP = AP.items;
        let sP = !1;
        for (let SP = 0; SP < fP.length; SP++) {
          const GP = fP[SP];
          PP.has(SP) ? RP(GP) : (sP = !0, JP(GP, SP), AP[vP](SP))
        }
        sP && AP[ZP]()
      }
      toArray() {
        return this.items.slice(0)
      }
      toJSON() {
        return this.toArray().map((PP => "function" === typeof PP.toJSON ? PP.toJSON() : PP))
      }
      clone(PP) {
        let JP;
        return PP ? (JP = new RA, JP.push(...this.items)) : JP = new RA(...this.map((PP => PP[zP] ? PP.clone() : PP))), JP
      }
    }
    DJ("array", {
      constructor: RA
    });
    class AA {
      keyByIndex = new Map;
      indexByKey = Object.create(null);
      nextIndex = 0;
      snapshots;
      indexOf(PP) {
        const JP = this.indexByKey[PP];
        return void 0 === JP ? void 0 : JP
      }
      assign(PP) {
        const JP = this.nextIndex++;
        return this.indexByKey[PP] = JP, this.keyByIndex.set(JP, PP), JP
      }
      snapshot(PP, JP) {
        (this.snapshots ??= new Map).set(PP, JP)
      }
      forgetSnapshot(PP) {
        this.snapshots?.delete(PP)
      }
      snapshotAt(PP) {
        return this.snapshots?.get(PP)
      }
      setIndex(PP, JP) {
        this.keyByIndex.set(PP, JP), this.indexByKey[JP] = PP
      }
      keyOf(PP) {
        return this.keyByIndex.get(PP)
      }
      cleanupAfterEncode() {
        if (void 0 !== this.snapshots) {
          for (const [PP] of this.snapshots) {
            const JP = this.keyByIndex.get(PP);
            void 0 !== JP && (delete this.indexByKey[JP], this.keyByIndex.delete(PP))
          }
          this.snapshots.clear()
        }
      }
      reset() {
        this.indexByKey = Object.create(null), this.keyByIndex.clear(), this.snapshots?.clear(), this.nextIndex = 0
      }
    }
    class fA {
      [zP];
      [GP];
      childType;
      [pP];
      $items = new Map;
      journal = new AA;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(PP) {
        (this._stream ??= aJ()).maxPerTick = PP
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(PP) {
        (this._stream ??= aJ()).priority = PP
      }
      get $indexes() {
        return this.journal.keyByIndex
      }
      get _collectionIndexes() {
        return this.journal.indexByKey
      }
      static[wP] = NR;
      static[IP] = bR;
      static COLLECTION_KIND = KR;
      static[gP](PP, JP, RP) {
        if (!RP || "string" === typeof PP[pP]) return !0;
        const AP = PP[jP](JP) ?? PP.journal.snapshotAt(JP);
        return RP.isChangeTreeVisible(AP[zP])
      }
      static is(PP) {
        return void 0 !== PP.map
      }
      constructor(PP) {
        if (Object.defineProperty(this, zP, {
            value: new mR(this),
            enumerable: !1,
            writable: !0
          }), this[pP] = void 0, PP)
          if (PP instanceof Map || PP instanceof fA) PP.forEach(((PP, JP) => this.set(JP, PP)));
          else
            for (const JP in PP) this.set(JP, PP[JP])
      }
      static initializeForDecoder() {
        const PP = Object.create(fA.prototype);
        return PP.$items = new Map, PP.journal = new AA, PP[pP] = void 0, rR(PP), PP
      } [Symbol.iterator]() {
        return this.$items[Symbol.iterator]()
      }
      get[Symbol.toStringTag]() {
        return this.$items[Symbol.toStringTag]
      }
      static get[Symbol.species]() {
        return fA
      }
      set(PP, JP) {
        if (void 0 === JP || null === JP) throw new Error(`MapSchema#set('${PP}', ${JP}): trying to set ${JP} value on '${PP}'.`);
        "object" === typeof JP && this[pP] && uR(JP, this[pP], this, PP), PP = PP.toString();
        const RP = this[zP],
          AP = void 0 !== JP[zP],
          sP = this.journal;
        let SP, GP = sP.indexOf(PP);
        if (void 0 !== GP) {
          SP = fP.REPLACE;
          const RP = this.$items.get(PP);
          if (RP === JP) return;
          AP && (SP = fP.DELETE_AND_ADD, void 0 !== RP && RP[zP].root?.remove(RP[zP])), void 0 !== sP.snapshotAt(GP) && sP.forgetSnapshot(GP)
        } else GP = sP.assign(PP), SP = fP.ADD;
        return this.$items.set(PP, JP), SP === fP.ADD && RP.isStreamCollection ? void 0 !== RP.root && iJ(this, RP.root, GP) : RP.change(GP, SP), AP && JP[zP].setParent(this, RP.root, GP), this
      }
      get(PP) {
        return this.$items.get(PP)
      }
      getOrInsert(PP, JP) {
        return this.$items.has(PP) ? this.$items.get(PP) : (this.set(PP, JP), JP)
      }
      getOrInsertComputed(PP, JP) {
        if (this.$items.has(PP)) return this.$items.get(PP);
        const RP = JP(PP);
        return this.set(PP, RP), RP
      }
      delete(PP) {
        if (!this.$items.has(PP)) return !1;
        const JP = this.journal.indexOf(PP),
          RP = this.$items.get(PP),
          AP = this[zP];
        if (AP.isStreamCollection) {
          const fP = AP.root;
          let sP = !1;
          return void 0 !== fP && (sP = WJ(this, fP, this[GP], JP)), void 0 !== RP?.[zP] && fP?.remove(RP[zP]), this.$items.delete(PP), sP || this.journal.snapshot(JP, RP), !0
        }
        return this.journal.snapshot(JP, RP), AP.delete(JP), this.$items.delete(PP)
      }
      clear() {
        const PP = this[zP];
        PP.discard(), PP.forEachChild(((JP, RP) => {
          PP.root?.remove(JP)
        })), this.journal.reset(), this.$items.clear(), PP.operation(fP.CLEAR)
      } [HP]() {
        const PP = this[zP];
        if (PP.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed MapSchema (pooling not supported).");
        this.$items.forEach((PP => PP?.[HP]?.())), this.$items.clear(), this.journal.reset(), PP.recycle(), this[GP] = void 0
      }
      has(PP) {
        return this.$items.has(PP)
      }
      forEach(PP) {
        this.$items.forEach(PP)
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
        this[zP].pause()
      }
      resumeTracking() {
        this[zP].resume()
      }
      untracked(PP) {
        return this[zP].untracked(PP)
      }
      get isTrackingPaused() {
        return this[zP].paused
      }
      setIndex(PP, JP) {
        this.journal.setIndex(PP, JP)
      }
      getIndex(PP) {
        return this.journal.keyOf(PP)
      } [jP](PP) {
        const JP = this.journal.keyOf(PP);
        return void 0 !== JP ? this.$items.get(JP) : void 0
      } [vP](PP) {
        const JP = this.journal.keyOf(PP);
        void 0 !== JP && (this.$items.delete(JP), this.journal.keyByIndex.delete(PP))
      } [yP](PP, JP, RP) {
        let AP = null;
        if (this.$items.forEach(((fP, sP) => {
            PP.has(sP) ? RP(fP) : ((AP ??= new Set).add(sP), JP(fP, sP))
          })), null !== AP) {
          AP.forEach((PP => {
            this.$items.delete(PP), delete this.journal.indexByKey[PP]
          }));
          const PP = [];
          this.journal.keyByIndex.forEach(((JP, RP) => {
            AP.has(JP) && PP.push(RP)
          }));
          for (let JP = 0; JP < PP.length; JP++) this.journal.keyByIndex.delete(PP[JP])
        }
      } [LP]() {
        this.journal.cleanupAfterEncode()
      }
      _dropView(PP) {
        XJ(this, PP)
      }
      _unregister() {}
      toJSON() {
        return Object.fromEntries(Array.from(this, (PP => {
          let [JP, RP] = PP;
          return [JP, "function" === typeof RP.toJSON ? RP.toJSON() : RP]
        })))
      }
      clone(PP) {
        let JP;
        return PP ? JP = Object.assign(new fA, this) : (JP = new fA, this.forEach(((PP, RP) => {
          PP[zP] ? JP.set(RP, PP.clone()) : JP.set(RP, PP)
        }))), JP
      }
    }
    DJ("map", {
      constructor: fA
    });
    class sA {
      [zP];
      [GP];
      [pP];
      $items = new Map;
      deletedItems = {};
      $refId = 0;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(PP) {
        (this._stream ??= aJ()).maxPerTick = PP
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(PP) {
        (this._stream ??= aJ()).priority = PP
      }
      static[wP] = cR;
      static[IP] = bR;
      static COLLECTION_KIND = CR;
      static[gP](PP, JP, RP) {
        return !RP || "string" === typeof PP[pP] || RP.isChangeTreeVisible((PP[jP](JP) ?? PP.deletedItems[JP])[zP])
      }
      static is(PP) {
        return void 0 !== PP.collection
      }
      constructor(PP) {
        Object.defineProperty(this, zP, {
          value: new mR(this),
          enumerable: !1,
          writable: !0
        }), this[pP] = void 0, PP && PP.forEach((PP => this.add(PP)))
      }
      static initializeForDecoder() {
        const PP = Object.create(sA.prototype);
        return PP.$items = new Map, PP.deletedItems = {}, PP.$refId = 0, PP[pP] = void 0, rR(PP), PP
      }
      add(PP) {
        const JP = this.$refId++,
          RP = this[zP];
        return this.$items.set(JP, PP), RP.isStreamCollection ? void 0 !== RP.root && iJ(this, RP.root, JP) : RP.change(JP), void 0 !== PP[zP] && PP[zP].setParent(this, RP.root, JP), JP
      }
      at(PP) {
        const JP = Array.from(this.$items.keys())[PP];
        return this.$items.get(JP)
      }
      entries() {
        return this.$items.entries()
      }
      delete(PP) {
        const JP = this.$items.entries();
        let RP, AP;
        for (;
          (AP = JP.next()) && !AP.done;)
          if (PP === AP.value[1]) {
            RP = AP.value[0];
            break
          } if (void 0 === RP) return !1;
        const fP = this[zP];
        if (fP.isStreamCollection) {
          const PP = fP.root,
            JP = this.$items.get(RP);
          return void 0 !== PP && WJ(this, PP, this[GP], RP), void 0 !== JP?.[zP] && PP?.remove(JP[zP]), this.deletedItems[RP] = JP, this.$items.delete(RP)
        }
        return this.deletedItems[RP] = fP.delete(RP), this.$items.delete(RP)
      }
      clear() {
        const PP = this[zP];
        PP.discard(), PP.forEachChild(((JP, RP) => {
          PP.root?.remove(JP)
        })), this.$items.clear(), PP.operation(fP.CLEAR)
      } [HP]() {
        const PP = this[zP];
        if (PP.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed CollectionSchema (pooling not supported).");
        this.$items.forEach((PP => PP?.[HP]?.())), this.$items.clear(), this.deletedItems = {}, this.$refId = 0, PP.recycle(), this[GP] = void 0
      }
      has(PP) {
        return Array.from(this.$items.values()).some((JP => JP === PP))
      }
      forEach(PP) {
        this.$items.forEach(((JP, RP, AP) => PP(JP, RP, this)))
      }
      values() {
        return this.$items.values()
      }
      get size() {
        return this.$items.size
      }
      pauseTracking() {
        this[zP].pause()
      }
      resumeTracking() {
        this[zP].resume()
      }
      untracked(PP) {
        return this[zP].untracked(PP)
      }
      get isTrackingPaused() {
        return this[zP].paused
      } [Symbol.iterator]() {
        return this.$items.values()
      }
      setIndex(PP, JP) {}
      getIndex(PP) {
        return PP
      } [jP](PP) {
        return this.$items.get(PP)
      } [vP](PP) {
        this.$items.delete(PP)
      } [yP](PP, JP, RP) {
        let AP = null;
        if (this.$items.forEach(((fP, sP) => {
            PP.has(sP) ? RP(fP) : ((AP ??= []).push(sP), JP(fP, sP))
          })), null !== AP)
          for (let fP = 0; fP < AP.length; fP++) this[vP](AP[fP])
      } [LP]() {
        for (const PP in this.deletedItems) delete this.deletedItems[PP]
      }
      _dropView(PP) {
        XJ(this, PP)
      }
      _unregister() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const PP = [];
        return this.forEach(((JP, RP) => {
          PP.push("function" === typeof JP.toJSON ? JP.toJSON() : JP)
        })), PP
      }
      clone(PP) {
        let JP;
        return PP ? JP = Object.assign(new sA, this) : (JP = new sA, this.forEach((PP => {
          PP[zP] ? JP.add(PP.clone()) : JP.add(PP)
        }))), JP
      }
    }
    DJ("collection", {
      constructor: sA
    });
    class SA {
      [zP];
      [GP];
      [pP];
      $items = new Map;
      deletedItems = {};
      $refId = 0;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(PP) {
        (this._stream ??= aJ()).maxPerTick = PP
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(PP) {
        (this._stream ??= aJ()).priority = PP
      }
      static[wP] = cR;
      static[IP] = bR;
      static COLLECTION_KIND = QR;
      static[gP](PP, JP, RP) {
        return !RP || "string" === typeof PP[pP] || RP.isVisible((PP[jP](JP) ?? PP.deletedItems[JP])[zP])
      }
      static is(PP) {
        return void 0 !== PP.set
      }
      constructor(PP) {
        Object.defineProperty(this, zP, {
          value: new mR(this),
          enumerable: !1,
          writable: !0
        }), this[pP] = void 0, PP && PP.forEach((PP => this.add(PP)))
      }
      static initializeForDecoder() {
        const PP = Object.create(SA.prototype);
        return PP.$items = new Map, PP.deletedItems = {}, PP.$refId = 0, PP[pP] = void 0, rR(PP), PP
      }
      add(PP) {
        if (this.has(PP)) return !1;
        const JP = this.$refId++,
          RP = this[zP];
        return this.$items.set(JP, PP), RP.isStreamCollection ? void 0 !== RP.root && iJ(this, RP.root, JP) : RP.change(JP, fP.ADD), void 0 !== PP[zP] && PP[zP].setParent(this, RP.root, JP), JP
      }
      entries() {
        return this.$items.entries()
      }
      delete(PP) {
        const JP = this.$items.entries();
        let RP, AP;
        for (;
          (AP = JP.next()) && !AP.done;)
          if (PP === AP.value[1]) {
            RP = AP.value[0];
            break
          } if (void 0 === RP) return !1;
        const fP = this[zP];
        if (fP.isStreamCollection) {
          const PP = fP.root,
            JP = this.$items.get(RP);
          return void 0 !== PP && WJ(this, PP, this[GP], RP), void 0 !== JP?.[zP] && PP?.remove(JP[zP]), this.deletedItems[RP] = JP, this.$items.delete(RP)
        }
        return this.deletedItems[RP] = fP.delete(RP), this.$items.delete(RP)
      }
      clear() {
        const PP = this[zP];
        PP.discard(), this.$items.clear(), PP.operation(fP.CLEAR)
      } [HP]() {
        const PP = this[zP];
        if (PP.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed SetSchema (pooling not supported).");
        this.$items.forEach((PP => PP?.[HP]?.())), this.$items.clear(), this.deletedItems = {}, this.$refId = 0, PP.recycle(), this[GP] = void 0
      }
      has(PP) {
        const JP = this.$items.values();
        let RP, AP = !1;
        for (;
          (RP = JP.next()) && !RP.done;)
          if (PP === RP.value) {
            AP = !0;
            break
          } return AP
      }
      forEach(PP) {
        this.$items.forEach(((JP, RP, AP) => PP(JP, RP, this)))
      }
      values() {
        return this.$items.values()
      }
      get size() {
        return this.$items.size
      }
      pauseTracking() {
        this[zP].pause()
      }
      resumeTracking() {
        this[zP].resume()
      }
      untracked(PP) {
        return this[zP].untracked(PP)
      }
      get isTrackingPaused() {
        return this[zP].paused
      } [Symbol.iterator]() {
        return this.$items.values()
      }
      setIndex(PP, JP) {}
      getIndex(PP) {
        return PP
      } [jP](PP) {
        return this.$items.get(PP)
      } [vP](PP) {
        this.$items.delete(PP)
      } [yP](PP, JP, RP) {
        let AP = null;
        if (this.$items.forEach(((fP, sP) => {
            PP.has(sP) ? RP(fP) : ((AP ??= []).push(sP), JP(fP, sP))
          })), null !== AP)
          for (let fP = 0; fP < AP.length; fP++) this[vP](AP[fP])
      } [LP]() {
        for (const PP in this.deletedItems) delete this.deletedItems[PP]
      }
      _dropView(PP) {
        XJ(this, PP)
      }
      _unregister() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const PP = [];
        return this.forEach(((JP, RP) => {
          PP.push("function" === typeof JP.toJSON ? JP.toJSON() : JP)
        })), PP
      }
      clone(PP) {
        let JP;
        return PP ? JP = Object.assign(new SA, this) : (JP = new SA, this.forEach((PP => {
          PP[zP] ? JP.add(PP.clone()) : JP.add(PP)
        }))), JP
      }
    }
    DJ("set", {
      constructor: SA
    });
    class GA {
      [zP];
      [GP];
      [pP];
      $items = new Map;
      $nextPosition = 0;
      _itemIndex = new Map;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(PP) {
        (this._stream ??= aJ()).maxPerTick = PP
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(PP) {
        (this._stream ??= aJ()).priority = PP
      }
      static $isStream = !0;
      static[wP] = cR;
      static[IP] = bR;
      static COLLECTION_KIND = MR;
      static[gP](PP, JP, RP) {
        if (!RP) return !0;
        const AP = PP[jP](JP);
        return void 0 !== AP && RP.isVisible(AP[zP])
      }
      static is(PP) {
        return PP && void 0 !== PP.stream
      }
      constructor() {
        Object.defineProperty(this, zP, {
          value: new mR(this),
          enumerable: !1,
          writable: !0
        }), this[pP] = void 0
      }
      static initializeForDecoder() {
        const PP = Object.create(GA.prototype);
        return PP.$items = new Map, PP.$nextPosition = 0, PP._itemIndex = new Map, PP[pP] = void 0, rR(PP), PP
      }
      add(PP) {
        if (this._itemIndex.has(PP)) return -1;
        const JP = this.$nextPosition++;
        this.$items.set(JP, PP), this._itemIndex.set(PP, JP);
        const RP = this[zP].root;
        return void 0 !== PP[zP] && PP[zP].setParent(this, RP, JP), void 0 !== RP && iJ(this, RP, JP), JP
      }
      remove(PP) {
        const JP = this._itemIndex.get(PP);
        if (void 0 === JP) return !1;
        this._itemIndex.delete(PP), this.$items.delete(JP);
        const RP = this[zP].root;
        return void 0 !== RP && (WJ(this, RP, this[GP], JP), void 0 !== PP[zP] && RP.remove(PP[zP])), !0
      }
      has(PP) {
        return this._itemIndex.has(PP)
      }
      clear() {
        const PP = this[zP].root;
        if (void 0 !== PP) {
          ! function(PP, JP, RP) {
            const AP = PP._stream;
            if (void 0 !== AP) {
              AP.broadcastPending.clear();
              for (const PP of AP.sentBroadcast) AP.broadcastDeletes.add(PP);
              AP.sentBroadcast.clear(), JP.forEachActiveView((PP => {
                AP.pendingByView.get(PP.id)?.clear();
                const JP = AP.sentByView.get(PP.id);
                if (void 0 !== JP && JP.size > 0) {
                  let AP = PP.changes.get(RP);
                  void 0 === AP && (AP = new Map, PP.changes.set(RP, AP));
                  for (const PP of JP) AP.set(PP, fP.DELETE);
                  JP.clear()
                }
              }))
            }
          }(this, PP, this[GP]);
          for (const JP of this.$items.values()) void 0 !== JP[zP] && PP.remove(JP[zP])
        }
        this.$items.clear(), this._itemIndex.clear()
      }
      forEach(PP) {
        for (const [JP, RP] of this.$items) PP(RP, JP, this)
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
      setIndex(PP, JP) {}
      getIndex(PP) {
        return PP
      } [jP](PP) {
        return this.$items.get(PP)
      } [vP](PP) {
        const JP = this.$items.get(PP);
        void 0 !== JP && (this._itemIndex.delete(JP), this.$items.delete(PP))
      } [yP]() {} [LP]() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const PP = [];
        return this.forEach((JP => {
          PP.push("function" === typeof JP?.toJSON ? JP.toJSON() : JP)
        })), PP
      }
      clone(PP) {
        if (PP) {
          return Object.assign(new GA, this)
        }
        const JP = new GA;
        return JP.maxPerTick = this.maxPerTick, this.forEach((PP => {
          JP.add("function" === typeof PP?.clone ? PP.clone() : PP)
        })), JP
      }
      _dropView(PP) {
        XJ(this, PP)
      }
      _unregister() {}
    }
    DJ("stream", {
      constructor: GA
    });
    class lA {
      [DP] = !0;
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
      constructor(PP) {
        this._type = PP
      }
      default (PP) {
        return this._default = PP, this._hasDefault = !0, this
      }
      view(PP) {
        return this._view = PP ?? -1, this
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
        const PP = this._type;
        if (PP && "object" === typeof PP && void 0 !== PP.array) throw new Error(hJ);
        return this._stream = !0, this
      }
      priority(PP) {
        return this._streamPriority = PP, this
      }
      deprecated() {
        let PP = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this._deprecated = !0, this._deprecatedThrows = PP, this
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

    function wA(PP) {
      return null != PP && !0 === PP[DP]
    }

    function IA(PP) {
      return () => new lA(PP)
    }

    function gA(PP) {
      if (wA(PP)) {
        const JP = PP._type;
        throw new Error(`t.array/map/set/collection(): a t.* builder is not a valid element type \u2014 ${"string"===typeof JP?`use the type name instead: t.array("${JP}")`:'collections accept a Schema class or a primitive type name ("string", "number", \u2026)'}.`)
      }
      return PP
    }

    function jA(PP) {
      return new lA({
        quantized: NJ(PP)
      })
    }
    const vA = Object.freeze({
        string: IA("string"),
        number: IA("number"),
        boolean: IA("boolean"),
        int8: IA("int8"),
        uint8: IA("uint8"),
        int16: IA("int16"),
        uint16: IA("uint16"),
        int32: IA("int32"),
        uint32: IA("uint32"),
        int64: IA("int64"),
        uint64: IA("uint64"),
        float32: IA("float32"),
        float64: IA("float64"),
        bigint64: IA("bigint64"),
        biguint64: IA("biguint64"),
        ref: PP => new lA(PP),
        array: PP => new lA({
          array: gA(PP)
        }),
        map: PP => new lA({
          map: gA(PP)
        }),
        set: PP => new lA({
          set: gA(PP)
        }),
        collection: PP => new lA({
          collection: gA(PP)
        }),
        stream: PP => {
          const JP = new lA({
            stream: gA(PP)
          });
          return JP._stream = !0, JP
        },
        quantized: jA,
        angle: PP => jA({
          min: 0,
          max: 2 * Math.PI,
          mode: "wrap",
          bits: PP?.bits ?? 16
        })
      }),
      yA = -1;

    function zA(PP) {
      return eJ.register(PP), PP
    }

    function pA() {
      let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : yA;
      return function(JP, RP) {
        const AP = UJ.initialize(JP.constructor);
        UJ.setTag(AP, RP, PP)
      }
    }

    function xA(PP, JP) {
      const RP = UJ.initialize(PP.constructor);
      UJ.setUnreliable(RP, JP)
    }

    function LA(PP, JP) {
      const RP = UJ.initialize(PP.constructor);
      UJ.setPatchOnly(RP, JP)
    }

    function HA(PP, JP) {
      const RP = UJ.initialize(PP.constructor);
      UJ.setFullStateOnly(RP, JP)
    }

    function ZA(PP, JP) {
      return function(RP, AP) {
        const fP = RP.constructor;
        if (!PP) throw new Error(`${fP.name}: @type() reference provided for "${AP}" is undefined. Make sure you don't have any circular dependencies.`);
        PP = KJ(PP, `${fP.name}.${AP}`), eJ.register(fP);
        const sP = Object.getPrototypeOf(fP)[Symbol.metadata],
          SP = UJ.initialize(fP);
        let GP = SP[AP];
        if (void 0 !== SP[GP]) {
          if (SP[GP].deprecated) return;
          if (void 0 !== SP[GP].type) {
            const PP = new Error(`@colyseus/schema: Duplicate '${AP}' definition on '${fP.name}'.\nCheck @type() annotation`);
            throw new Error(`${PP.message} ${PP.stack.split("\n")[4].trim()}`)
          }
        } else GP = SP[YP] ?? (sP && sP[YP]) ?? -1, GP++;
        if (JP && JP.manual) UJ.addField(SP, GP, AP, PP, {
          enumerable: !0,
          configurable: !0,
          writable: !0
        });
        else {
          const {
            complexTypeKlass: JP,
            childType: RP
          } = dJ(PP);
          UJ.addField(SP, GP, AP, PP, DA(AP, GP, RP, JP))
        }
        SP[TP][AP] && Object.defineProperty(RP, AP, SP[TP][AP]), ("string" === typeof PP || cJ(PP)) && (SP[aP] || Object.defineProperty(SP, aP, {
          value: [],
          enumerable: !1,
          configurable: !0,
          writable: !0
        }), SP[aP][GP] = "string" === typeof PP ? JJ[PP] : qJ(PP.quantized))
      }
    }
    const nA = {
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

    function DA(PP, JP, RP, AP) {
      let sP;
      return sP = AP ? function(PP, JP, RP, AP) {
        const sP = AP.constructor === RA,
          SP = AP.constructor === fA;
        return function(PP) {
          const AP = this[nP],
            GP = AP[JP];
          if (PP !== GP) {
            if (void 0 !== PP && null !== PP) {
              if (!sP || PP instanceof RA)
                if (!SP || PP instanceof fA) PP[pP] = RP;
                else {
                  const JP = new fA;
                  if (JP[pP] = RP, PP instanceof Map) PP.forEach(((PP, RP) => JP.set(RP, PP)));
                  else
                    for (const RP in PP) JP.set(RP, PP[RP]);
                  PP = JP
                }
              else {
                const JP = new RA;
                JP[pP] = RP, JP.push(...PP), PP = JP
              }
              const AP = this[zP],
                wP = this.constructor;
              void 0 !== GP && null !== GP && GP[zP] ? (AP.root?.remove(GP[zP]), wP[lP](AP, JP, fP.DELETE_AND_ADD)) : wP[lP](AP, JP, fP.ADD), PP[zP]?.setParent(this, AP.root, JP)
            } else void 0 !== GP && null !== GP && this[zP].delete(JP);
            AP[JP] = PP
          }
        }
      }(0, JP, RP, AP) : "string" === typeof RP ? function(PP, JP, RP) {
        const AP = nA[RP],
          sP = "string" === RP,
          SP = "boolean" === RP;
        return function(RP) {
          const GP = this[nP],
            wP = GP[JP];
          if (RP !== wP) {
            if (void 0 !== RP && null !== RP) {
              if (!SP && void 0 !== AP && typeof RP !== AP && (!sP || null !== RP)) {
                const JP = RP && RP.constructor ? ` (${RP.constructor.name})` : "";
                throw new ER(`a '${AP}' was expected, but '${JSON.stringify(RP)}'${JP} was provided in ${this.constructor.name}#${PP}`)
              }
              this.constructor[lP](this[zP], JP, fP.ADD)
            } else void 0 !== wP && null !== wP && this[zP].delete(JP);
            GP[JP] = RP
          }
        }
      }(PP, JP, RP) : cJ(RP) ? function(PP, JP, RP) {
        return function(AP) {
          const sP = this[nP],
            SP = sP[JP];
          if (void 0 !== AP && null !== AP) {
            if ("number" !== typeof AP) throw new ER(`a 'number' was expected, but '${JSON.stringify(AP)}' was provided in ${this.constructor.name}#${PP}`);
            if ((AP = kJ(RP, FJ(RP, AP))) === SP) return;
            this.constructor[lP](this[zP], JP, fP.ADD)
          } else {
            if (AP === SP) return;
            void 0 !== SP && null !== SP && this[zP].delete(JP)
          }
          sP[JP] = AP
        }
      }(PP, JP, RP.quantized) : function(PP, JP, RP) {
        return function(AP) {
          const sP = this[nP],
            SP = sP[JP];
          if (AP !== SP) {
            if (void 0 !== AP && null !== AP) {
              uR(AP, RP, this, PP);
              const sP = this[zP],
                GP = this.constructor;
              void 0 !== SP && null !== SP && SP[zP] ? (sP.root?.remove(SP[zP]), GP[lP](sP, JP, fP.DELETE_AND_ADD)) : GP[lP](sP, JP, fP.ADD), AP[zP]?.setParent(this, sP.root, JP)
            } else void 0 !== SP && null !== SP && this[zP].delete(JP);
            sP[JP] = AP
          }
        }
      }(PP, JP, RP), {
        get: function() {
          return this[nP][JP]
        },
        set: sP,
        enumerable: !0,
        configurable: !0
      }
    }

    function TA() {
      let PP = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      return function(JP, RP) {
        const AP = UJ.initialize(JP.constructor);
        UJ.setDeprecated(AP, RP), PP && (AP[TP] ??= {}, AP[TP][RP] = {
          get: function() {
            throw new Error(`${RP} is deprecated.`)
          },
          set: function(PP) {},
          enumerable: !1,
          configurable: !0
        }, Object.defineProperty(JP, RP, AP[TP][RP]))
      }
    }
    let hA = !1;

    function aA(PP, JP, RP) {
      hA || (hA = !0, console.warn("@colyseus/schema: defineTypes() is deprecated and will be removed in a future release. Use schema() with t.* field builders instead \u2192 https://docs.colyseus.io/state/schema"));
      for (let AP in JP) ZA(JP[AP], RP)(PP.prototype, AP);
      return PP
    }

    function YA(PP, JP) {
      let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : WA;
      if (null == PP || "object" !== typeof PP) throw new Error(`schema(): first argument must be a fields object (got ${typeof PP}).`);
      const AP = {},
        fP = {},
        sP = {},
        SP = {},
        GP = (PP, JP) => {
          if (JP.hasDefault)((PP, JP) => {
            "function" === typeof JP ? SP[PP] = JP : JP && "function" === typeof JP.clone ? SP[PP] = () => JP.clone() : sP[PP] = JP
          })(PP, JP.default);
          else if (!JP.optional) {
            const RP = function(PP) {
              if (PP && "object" === typeof PP) {
                if (void 0 !== PP.array) return () => new RA;
                if (void 0 !== PP.map) return () => new fA;
                if (void 0 !== PP.set) return () => new SA;
                if (void 0 !== PP.collection) return () => new sA;
                if (void 0 !== PP.stream) return () => new GA
              } else if ("function" === typeof PP && WA.is(PP) && (!PP.prototype.initialize || 0 === PP.prototype.initialize.length)) return () => new PP
            }(JP.type);
            RP && (SP[PP] = RP)
          }
        },
        lP = {},
        wP = [],
        IP = [],
        gP = {},
        jP = [],
        vP = [],
        yP = {},
        zP = [];
      for (const nP in PP) {
        const RP = PP[nP],
          sP = `schema(${JP?`'${JP}'`:""}): field '${nP}'`;
        if (wA(RP)) {
          const PP = RP.toDefinition();
          if (PP.noSync) {
            if (void 0 !== PP.view || PP.unreliable || PP.patchOnly || PP.fullStateOnly || PP.stream) throw new Error(`${sP} uses .noSync() together with a sync-only modifier (.view/.unreliable/.patchOnly/.fullStateOnly/.stream). A local-only field cannot be synchronized.`);
            GP(nP, PP);
            continue
          }
          if (PP.patchOnly && PP.fullStateOnly) throw new Error(`${sP} uses .patchOnly() together with .fullStateOnly(). Those are the only two delivery channels, so the field would never reach a client \u2014 use .noSync() if that is intended.`);
          const JP = KJ(PP.type, sP);
          if ("function" === typeof JP && !WA.is(JP)) throw new Error(`${sP} is a synced ref to non-Schema class '${JP.name||"(anonymous)"}' \u2014 use .noSync(), or Metadata.setFields().`);
          AP[nP] = JP, void 0 !== PP.view && (lP[nP] = PP.view), PP.unreliable && wP.push(nP), PP.patchOnly && IP.push(nP), PP.deprecated && (gP[nP] = PP.deprecatedThrows), PP.fullStateOnly && jP.push(nP), PP.stream && vP.push(nP), void 0 !== PP.streamPriority && (yP[nP] = PP.streamPriority), PP.optional && zP.push(nP), GP(nP, PP)
        } else {
          if ("function" !== typeof RP) throw new Error(`${sP} must be a t.* builder, Schema subclass, or method (got ${typeof RP}).`);
          WA.is(RP) ? (AP[nP] = RP, RP.prototype.initialize && 0 !== RP.prototype.initialize.length || (SP[nP] = () => new RP)) : fP[nP] = RP
        }
      }
      const pP = PP => {
          for (const JP in sP) PP[JP] = sP[JP];
          for (const JP in SP) PP[JP] = SP[JP]()
        },
        xP = () => {
          const PP = {};
          return pP(PP), PP
        },
        LP = "function" === typeof fP.initialize,
        HP = fP.initialize ?? RP._initialize,
        ZP = class extends RP {
          constructor() {
            for (var PP = arguments.length, JP = new Array(PP), RP = 0; RP < PP; RP++) JP[RP] = arguments[RP];
            const fP = JP[0];
            void 0 === fP ? (super(), pP(this)) : super(Object.assign(xP(), LP ? (PP => {
              const JP = Object.keys(AP),
                RP = {};
              for (const AP in PP) JP.includes(AP) || (RP[AP] = PP[AP]);
              return RP
            })(fP) : fP)), HP && new.target === ZP && HP.apply(this, JP)
          }
        };
      JP && Object.defineProperty(ZP, "name", {
        value: JP
      }), UJ.setFields(ZP, AP), ZP._getDefaultValues = xP, ZP._initialize = HP, Object.assign(ZP.prototype, fP);
      for (const nP in lP) pA(lP[nP])(ZP.prototype, nP);
      for (const nP of wP) xA(ZP.prototype, nP);
      for (const nP of IP) LA(ZP.prototype, nP);
      for (const nP in gP) TA(gP[nP])(ZP.prototype, nP);
      if (jP.length > 0 || vP.length > 0) {
        const PP = ZP[Symbol.metadata];
        for (const JP of jP) UJ.setFullStateOnly(PP, JP);
        for (const JP of vP) UJ.setStream(PP, JP);
        for (const JP in yP) UJ.setStreamPriority(PP, JP, yP[JP])
      }
      if (zP.length > 0) {
        const PP = ZP[Symbol.metadata];
        for (const JP of zP) PP[PP[JP]].optional = !0
      }
      return ZP.extend = (PP, JP) => YA(PP, JP, ZP), ZP
    }

    function iA(PP) {
      const JP = PP[zP].root,
        RP = {
          ops: {},
          refs: []
        };
      let AP = JP.changes.next;
      for (; AP;) {
        const PP = AP.changeTree;
        void 0 !== PP ? (RP.refs.push(`refId#${PP.ref[GP]}`), PP.forEach(((PP, JP) => {
          if (PP < 0 || !JP) return;
          const AP = fP[JP];
          RP.ops[AP] || (RP.ops[AP] = 0), RP.ops[AP]++
        })), AP = AP.next) : AP = AP.next
      }
      return RP
    }
    class WA {
      static[wP] = oR;
      static[IP] = tR;
      [GP];
      [nP];
      static initialize(PP) {
        Object.defineProperty(PP, zP, {
          value: new mR(PP),
          enumerable: !1,
          writable: !0
        }), PP[nP] = []
      }
      static initializeForDecoder() {
        const PP = Object.create(this.prototype);
        return rR(PP), PP[nP] = [], PP
      }
      static reset(PP) {
        const JP = PP?.[zP];
        if (void 0 === JP || "function" !== typeof JP.recycle) throw new Error("@colyseus/schema: Schema.reset() requires a tracked (encoder-side) instance.");
        if (void 0 !== JP.extraParents) throw new Error(`@colyseus/schema: cannot reset a shared instance (${PP.constructor.name}) with multiple parents.`);
        PP[HP]()
      } [HP]() {
        const PP = this.constructor[Symbol.metadata],
          JP = PP?.[iP] ?? [],
          RP = this[nP];
        for (let AP = 0; AP < JP.length; AP++) {
          const PP = RP[JP[AP]];
          PP?.[HP]?.()
        }
        this[zP].recycle(), this[GP] = void 0
      }
      static is(PP) {
        const JP = PP[Symbol.metadata];
        return "object" === typeof JP && null !== JP
      }
      static isSchema(PP) {
        return "function" === typeof PP?.assign
      }
      static[lP](PP, JP) {
        let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : fP.ADD;
        PP.change(JP, RP)
      }
      static[gP](PP, JP, RP) {
        const AP = PP.constructor[Symbol.metadata],
          fP = AP[JP]?.tag;
        return void 0 === RP ? void 0 === fP : void 0 === fP || (fP === yA ? RP.isChangeTreeVisible(PP[zP]) : RP.hasTagOnTree(PP[zP], fP))
      }
      constructor(PP) {
        WA.initialize(this), PP && WA.assignProps(this, PP)
      }
      assign(PP) {
        return WA.assignProps(this, PP), this
      }
      static assignProps(PP, JP) {
        const RP = PP.constructor[Symbol.metadata];
        if (RP && void 0 !== RP[YP])
          for (let fP = 0; fP <= RP[YP]; fP++) {
            const AP = RP[fP];
            if (!AP) continue;
            const sP = JP[AP.name];
            void 0 !== sP && (PP[AP.name] = sP)
          }
        const AP = Object.keys(JP);
        for (let fP = 0; fP < AP.length; fP++) {
          const sP = AP[fP];
          RP && void 0 !== RP[sP] || (PP[sP] = JP[sP])
        }
      }
      restore(PP) {
        const JP = this.constructor[Symbol.metadata];
        for (const RP in JP) {
          const AP = JP[RP],
            fP = AP.name,
            sP = AP.type,
            SP = PP[fP];
          if (void 0 !== SP && null !== SP)
            if ("string" === typeof sP) this[fP] = SP;
            else if (WA.is(sP)) {
            const PP = new sP;
            PP.restore(SP), this[fP] = PP
          } else if ("object" === typeof sP) {
            const PP = Object.keys(sP)[0],
              JP = sP[PP];
            if ("map" === PP) {
              const PP = this[fP];
              for (const RP in SP)
                if (WA.is(JP)) {
                  const AP = new JP;
                  AP.restore(SP[RP]), PP.set(RP, AP)
                } else PP.set(RP, SP[RP])
            } else if ("array" === PP) {
              const PP = this[fP];
              for (let RP = 0; RP < SP.length; RP++)
                if (WA.is(JP)) {
                  const AP = new JP;
                  AP.restore(SP[RP]), PP.push(AP)
                } else PP.push(SP[RP])
            }
          }
        }
        return this
      }
      setDirty(PP, JP) {
        const RP = this.constructor[Symbol.metadata];
        this[zP].change(RP[RP[PP]].index, JP)
      }
      pauseTracking() {
        this[zP].pause()
      }
      resumeTracking() {
        this[zP].resume()
      }
      untracked(PP) {
        return this[zP].untracked(PP)
      }
      get isTrackingPaused() {
        return this[zP].paused
      }
      clone() {
        const PP = Object.create(this.constructor.prototype);
        WA.initialize(PP);
        const JP = this.constructor[Symbol.metadata];
        for (const RP in JP) {
          const AP = JP[RP].name;
          "object" === typeof this[AP] && "function" === typeof this[AP]?.clone ? PP[AP] = this[AP].clone() : PP[AP] = this[AP]
        }
        return PP
      }
      toJSON() {
        const PP = {},
          JP = this.constructor[Symbol.metadata];
        for (const RP in JP) {
          const AP = JP[RP],
            fP = AP.name;
          AP.deprecated || null === this[fP] || "undefined" === typeof this[fP] || (PP[fP] = "function" === typeof this[fP].toJSON ? this[fP].toJSON() : this[fP])
        }
        return PP
      }
      discardAllChanges() {
        this[zP].discardAll()
      } [jP](PP) {
        return this[this.constructor[Symbol.metadata][PP].name]
      } [vP](PP) {
        this[this.constructor[Symbol.metadata][PP].name] = void 0
      }
      static debugRefIds(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          AP = arguments.length > 3 ? arguments[3] : void 0,
          fP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "";
        const sP = JP ? ` - ${JSON.stringify(PP.toJSON())}` : "",
          SP = PP[zP],
          lP = PP[GP],
          wP = AP ? AP.root.refCount[lP] : SP.refCount,
          IP = wP > 1 ? ` [\xd7${wP}]` : "";
        let gP = `${function(PP){return new Array(PP).fill(0).map(((JP,RP)=>RP===PP-1?"\u2514\u2500 ":"   ")).join("")}(RP)}${fP}${PP.constructor.name} (refId: ${lP})${IP}${sP}\n`;
        return SP.forEachChild(((fP, sP) => {
          let SP = sP;
          "number" === typeof sP && PP.$indexes && (SP = PP.$indexes.get(sP) ?? sP);
          const GP = void 0 !== PP.forEach && void 0 !== SP ? `["${SP}"]: ` : "";
          gP += this.debugRefIds(fP.ref, JP, RP + 1, AP, GP)
        })), gP
      }
      static debugRefIdEncodingOrder(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "allChanges";
        const RP = [],
          AP = PP[zP];
        if ("changes" === JP) {
          let PP = AP.root.changes?.next;
          for (; PP;) PP.changeTree && RP.push(PP.changeTree.ref[GP]), PP = PP.next;
          return RP
        }
        const fP = "allFilteredChanges" === JP,
          sP = new Set,
          SP = PP => {
            sP.has(PP) || (sP.add(PP), PP.isFiltered === fP && RP.push(PP.ref[GP]), PP.forEachChild(((PP, JP) => SP(PP))))
          };
        return SP(AP), RP
      }
      static debugRefIdsFromDecoder(PP) {
        return this.debugRefIds(PP.state, !1, 0, PP)
      }
      static debugChanges(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const RP = PP[zP],
          AP = JP ? "allChanges" : "changes";
        let sP = `${PP.constructor.name} (${PP[GP]}) -> .${AP}:\n`;
        return JP ? RP.forEachLive((PP => {
          sP += `- [${PP}]: ADD (${JSON.stringify(RP.getValue(Number(PP),!0))})\n`
        })) : RP.forEach(((PP, JP) => {
          PP < 0 || !JP || (sP += `- [${PP}]: ${fP[JP]} (${JSON.stringify(RP.getValue(Number(PP),!1))})\n`)
        })), sP
      }
    }
    sP(WA);
    const mA = {
      value: 0,
      enumerable: !1,
      writable: !0
    };
    class OA {
      types;
      nextUniqueId = 0;
      changeTrees = {};
      get refCount() {
        const PP = {};
        for (const JP in this.changeTrees) PP[JP] = this.changeTrees[JP].refCount;
        return PP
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
      enqueueFilterRefresh(PP) {
        this.types.hasFilters && (PP.flags & iR || (PP.flags |= iR, this.pendingFilterRefresh.push(PP)))
      }
      _nodePool = [];
      _nextViewId = 0;
      _freeViewIds = [];
      acquireViewId() {
        return this._freeViewIds.length > 0 ? this._freeViewIds.pop() : this._nextViewId++
      }
      releaseViewId(PP) {
        this._freeViewIds.push(PP)
      }
      activeViews = new Map;
      streamTrees = new Set;
      registerView(PP) {
        this.activeViews.set(PP.id, new WeakRef(PP))
      }
      unregisterView(PP) {
        this.activeViews.delete(PP.id);
        const JP = PP.id;
        for (const RP of this.streamTrees) RP._dropView(JP)
      }
      forEachActiveView(PP) {
        for (const [JP, RP] of this.activeViews) {
          const AP = RP.deref();
          if (void 0 !== AP) PP(AP);
          else {
            this.activeViews.delete(JP);
            for (const PP of this.streamTrees) PP._dropView(JP)
          }
        }
      }
      registerStream(PP) {
        this.streamTrees.add(PP)
      }
      unregisterStream(PP) {
        this.streamTrees.delete(PP)
      }
      constructor(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this.types = PP, this.nextUniqueId = JP
      }
      add(PP) {
        const JP = PP.ref;
        void 0 === JP[GP] && (mA.value = this.nextUniqueId++, Object.defineProperty(JP, GP, mA));
        const RP = JP[GP],
          AP = void 0 === this.changeTrees[RP];
        AP && (this.changeTrees[RP] = PP), PP.needsRestage && (PP.needsRestage = !1, PP.forEachLiveWithCtx(PP, RR));
        const fP = AP ? 0 : PP.refCount;
        return PP.refCount = fP + 1, fP > 0 && this.enqueueFilterRefresh(PP), AP
      }
      remove(PP) {
        const JP = PP.refCount - 1;
        if (JP <= 0) {
          if (PP.root = void 0, delete this.changeTrees[PP.ref[GP]], PP.isStreamCollection) {
            const JP = PP.ref;
            JP._unregister?.(), this.unregisterStream(JP)
          }
          this.removeFromQueue(PP), this.removeFromUnreliableQueue(PP), PP.refCount = 0, PP.needsRestage = !0, PP.forEachChild(((JP, RP) => {
            JP.removeParent(PP.ref) && (void 0 === JP.parentRef || JP.refCount > 0 ? this.remove(JP) : this.moveNextToParent(JP))
          }))
        } else PP.refCount = JP, this.enqueueFilterRefresh(PP), this.recursivelyMoveNextToParent(PP);
        return JP
      }
      recursivelyMoveNextToParent(PP) {
        this.moveNextToParent(PP), PP.forEachChild(((PP, JP) => this.recursivelyMoveNextToParent(PP)))
      }
      moveNextToParent(PP) {
        PP.changesNode && this._moveNextToParentInList(this.changes, PP, PP.changesNode, "changesNode"), PP.unreliableChangesNode && this._moveNextToParentInList(this.unreliableChanges, PP, PP.unreliableChangesNode, "unreliableChangesNode")
      }
      _moveNextToParentInList(PP, JP, RP, AP) {
        const fP = JP.parent;
        if (!fP || !fP[zP]) return;
        const sP = fP[zP][AP];
        sP && sP !== RP && (RP.position > sP.position || (RP.prev ? RP.prev.next = RP.next : PP.next = RP.next, RP.next ? RP.next.prev = RP.prev : PP.tail = RP.prev, RP.prev = PP.tail, RP.next = void 0, PP.tail.next = RP, PP.tail = RP, RP.position = PP.nextPosition++))
      }
      enqueueChangeTree(PP) {
        (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : PP.changesNode) || (PP.changesNode = this._appendToList(this.changes, PP))
      }
      enqueueUnreliable(PP) {
        (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : PP.unreliableChangesNode) || (PP.unreliableChangesNode = this._appendToList(this.unreliableChanges, PP))
      }
      _appendToList(PP, JP) {
        const RP = this._nodePool;
        let AP;
        return RP.length > 0 ? (AP = RP.pop(), AP.changeTree = JP, AP.next = void 0, AP.prev = void 0) : AP = {
          changeTree: JP,
          next: void 0,
          prev: void 0,
          position: 0
        }, PP.next ? (AP.prev = PP.tail, PP.tail.next = AP, PP.tail = AP) : (PP.nextPosition = 0, PP.next = AP, PP.tail = AP), AP.position = PP.nextPosition++, AP
      }
      releaseNode(PP) {
        PP.changeTree = void 0, PP.prev = void 0, PP.next = void 0, this._nodePool.push(PP)
      }
      removeFromQueue(PP) {
        return this._removeNode(this.changes, PP, PP.changesNode, "changesNode")
      }
      removeFromUnreliableQueue(PP) {
        return this._removeNode(this.unreliableChanges, PP, PP.unreliableChangesNode, "unreliableChangesNode")
      }
      _removeNode(PP, JP, RP, AP) {
        return !(!RP || RP.changeTree !== JP) && (RP.prev ? RP.prev.next = RP.next : PP.next = RP.next, RP.next ? RP.next.prev = RP.prev : PP.tail = RP.prev, JP[AP] = void 0, this.releaseNode(RP), !0)
      }
    }

    function rA(PP, JP) {
      if (-1 === JP || JP >= PP.length) return !1;
      const RP = PP.length - 1;
      for (let AP = JP; AP < RP; AP++) PP[AP] = PP[AP + 1];
      return PP.length = RP, !0
    }

    function XA(PP, JP, RP) {
      const AP = ~RP,
        fP = PP.changeTrees;
      for (const sP in fP) {
        const PP = fP[sP],
          RP = PP.visibleViews;
        void 0 !== RP && JP < RP.length && (RP[JP] &= AP);
        const SP = PP.subscribedViews;
        void 0 !== SP && JP < SP.length && (SP[JP] &= AP);
        const GP = PP.tagViews;
        void 0 !== GP && GP.forEach((PP => {
          JP < PP.length && (PP[JP] &= AP)
        }))
      }
    }
    const oA = new FinalizationRegistry((PP => {
      let {
        root: JP,
        id: RP,
        slot: AP,
        bit: fP
      } = PP;
      XA(JP, AP, fP), JP.activeViews.delete(RP);
      for (const sP of JP.streamTrees) sP._dropView(RP);
      JP.releaseViewId(RP)
    }));

    function NA(PP) {
      if (void 0 === PP) return "undefined";
      if (null === PP) return "null";
      const JP = typeof PP;
      return "string" === JP ? JSON.stringify(PP.length > 30 ? `${PP.slice(0,30)}\u2026` : PP) : "object" !== JP && "function" !== JP ? `${JP} ${String(PP)}` : Array.isArray(PP) ? `Array(${PP.length})` : PP.constructor?.name ?? "Object"
    }
    class cA {
      iterable;
      items;
      id = -1;
      _root;
      _slot = 0;
      _bit = 0;
      changes = new Map;
      constructor() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this.iterable = PP, PP && (this.items = [])
      }
      _bindRoot(PP) {
        void 0 === this._root && (this._root = PP, this.id = PP.acquireViewId(), this._slot = this.id >> 5, this._bit = 1 << (31 & this.id), PP.registerView(this), oA.register(this, {
          root: PP,
          id: this.id,
          slot: this._slot,
          bit: this._bit
        }, this))
      }
      dispose() {
        void 0 !== this._root && (this._root.unregisterView(this), XA(this._root, this._slot, this._bit), this._root.releaseViewId(this.id), oA.unregister(this), this._root = void 0, this.id = -1)
      }
      isVisible(PP) {
        const JP = PP.visibleViews,
          RP = this._slot;
        return void 0 !== JP && RP < JP.length && 0 !== (JP[RP] & this._bit)
      }
      markVisible(PP) {
        const JP = this._slot;
        let RP = PP.visibleViews;
        for (void 0 === RP && (RP = PP.visibleViews = []); RP.length <= JP;) RP.push(0);
        RP[JP] |= this._bit
      }
      unmarkVisible(PP) {
        const JP = PP.visibleViews;
        if (void 0 === JP) return;
        const RP = this._slot;
        RP < JP.length && (JP[RP] &= ~this._bit)
      }
      isSubscribed(PP) {
        const JP = PP.subscribedViews,
          RP = this._slot;
        return void 0 !== JP && RP < JP.length && 0 !== (JP[RP] & this._bit)
      }
      _setSubscribed(PP) {
        const JP = this._slot;
        let RP = PP.subscribedViews;
        for (void 0 === RP && (RP = PP.subscribedViews = []); RP.length <= JP;) RP.push(0);
        RP[JP] |= this._bit
      }
      _clearSubscribed(PP) {
        const JP = PP.subscribedViews;
        if (void 0 === JP) return;
        const RP = this._slot;
        RP < JP.length && (JP[RP] &= ~this._bit)
      }
      hasTagOnTree(PP, JP) {
        const RP = PP.tagViews;
        if (void 0 === RP) return !1;
        const AP = this._slot,
          fP = this._bit;
        for (let sP = JP; 0 !== sP; sP &= sP - 1) {
          const PP = RP.get(sP & -sP);
          if (void 0 !== PP && AP < PP.length && 0 !== (PP[AP] & fP)) return !0
        }
        return !1
      }
      addTag(PP, JP) {
        if (JP === yA) return;
        let RP = PP.tagViews;
        void 0 === RP && (RP = PP.tagViews = new Map);
        const AP = this._slot,
          fP = this._bit;
        for (let sP = JP; sP > 0; sP &= sP - 1) {
          const PP = sP & -sP;
          let JP = RP.get(PP);
          for (void 0 === JP && (JP = [], RP.set(PP, JP)); JP.length <= AP;) JP.push(0);
          JP[AP] |= fP
        }
      }
      removeTag(PP, JP) {
        if (JP === yA) return;
        const RP = PP.tagViews;
        if (void 0 === RP) return;
        const AP = this._slot,
          fP = ~this._bit;
        for (let sP = JP; sP > 0; sP &= sP - 1) {
          const PP = RP.get(sP & -sP);
          void 0 !== PP && AP < PP.length && (PP[AP] &= fP)
        }
      }
      removeAllTagsOnTree(PP) {
        const JP = PP.tagViews;
        if (void 0 === JP) return;
        const RP = this._slot,
          AP = ~this._bit;
        JP.forEach((PP => {
          RP < PP.length && (PP[RP] &= AP)
        }))
      }
      add(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : yA,
          RP = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        return this._add(PP, JP, RP, !1)
      }
      _addImmediate(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : yA;
        this._add(PP, JP, !0, !0)
      }
      _add(PP, JP, RP, AP) {
        const sP = PP?.[zP];
        if (!sP) return console.warn(`StateView#add(): expected a Schema instance or collection, received ${NA(PP)}`), !1;
        const SP = sP.parent;
        if (!SP && 0 !== PP[GP]) throw new Error(`Cannot add a detached instance to the StateView. Make sure to assign the "${sP.ref.constructor.name}" instance to the state before calling view.add()`);
        void 0 === this._root && void 0 !== sP.root && this._bindRoot(sP.root);
        const lP = SP?.[zP];
        if (!AP && lP?.isStreamCollection) return rJ(SP, this.id, sP.parentIndex), !0;
        const wP = PP.constructor[Symbol.metadata],
          IP = this.isVisible(sP);
        if (!this.iterable || !RP || IP && -1 !== this.items.indexOf(PP) || this.items.push(PP), this.markVisible(sP), RP && SP && this.addParentOf(sP, JP), !AP && sP.isStreamCollection) return !0;
        if (JP === yA && sP.isNew) return this._markSubtreeVisible(sP, JP), !1;
        let gP = this.changes.get(PP[GP]);
        void 0 === gP && (gP = new Map, this.changes.set(PP[GP], gP));
        let jP = !1;
        const vP = sP.encDescriptor.tags;
        if (sP.forEachChild(((PP, RP) => {
            const AP = vP[RP];
            if (void 0 !== AP) {
              if (!(AP === yA || JP !== yA && 0 !== (AP & JP))) return
            }
            this.add(PP.ref, JP, !1) && (jP = !0)
          })), JP !== yA) {
          this.addTag(sP, JP);
          const PP = wP?.[mP];
          if (void 0 !== PP)
            for (let RP = JP; RP > 0; RP &= RP - 1) PP[RP & -RP]?.forEach((PP => {
              sP.getChange(PP) !== fP.DELETE && gP.set(PP, fP.ADD)
            }))
        }
        if ((JP === yA || !IP) && (!sP.isNew || jP))
          if (sP.isArray && "string" !== typeof sP.refTarget[pP]) sP.refTarget.items.length > 0 && (gP.set(-1, fP.ADD), jP = !0);
          else {
            const PP = sP.encDescriptor.tags;
            sP.forEachLive((RP => {
              const AP = PP[RP];
              (void 0 === AP || AP === yA || JP !== yA && 0 !== (AP & JP)) && (gP.set(RP, fP.ADD), jP = !0)
            }))
          } return jP
      }
      _markSubtreeVisible(PP, JP) {
        const RP = PP.encDescriptor.tags;
        PP.forEachChild(((PP, AP) => {
          const fP = RP[AP];
          if (void 0 !== fP) {
            if (!(fP === yA || JP !== yA && 0 !== (fP & JP))) return
          }
          PP.isNew ? (this.markVisible(PP), this._markSubtreeVisible(PP, JP)) : this._add(PP.ref, JP, !1, !1)
        }))
      }
      addParentOf(PP, JP) {
        const RP = PP.parent[zP],
          AP = PP.parentIndex;
        this.isVisible(RP) || this.markVisible(RP);
        const sP = RP.parent?.[zP];
        if (sP && this.addParentOf(RP, JP), RP.hasFilteredFields && RP.getChange(AP) !== fP.DELETE) {
          let sP = this.changes.get(RP.ref[GP]);
          void 0 === sP && (sP = new Map, this.changes.set(RP.ref[GP], sP));
          const SP = RP.encDescriptor.tags[AP];
          void 0 !== SP && SP !== yA && 0 !== (SP & JP) && this.addTag(RP, JP), sP.set(RP.isArray ? PP : AP, fP.ADD)
        }
      }
      _touchAncestorsOf(PP) {
        let JP = PP.parent?.[zP];
        if (void 0 === JP) return;
        const RP = [];
        for (; void 0 !== JP;) {
          if (JP.hasFilteredFields) {
            const PP = JP.ref[GP];
            if (this.changes.has(PP)) break;
            RP.push(JP)
          }
          JP = JP.parent?.[zP]
        }
        for (let AP = RP.length - 1; AP >= 0; AP--) this.changes.set(RP[AP].ref[GP], new Map)
      }
      remove(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : yA,
          RP = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const AP = PP?.[zP];
        if (!AP) return console.warn(`StateView#remove(): expected a Schema instance or collection, received ${NA(PP)}`), this;
        const sP = AP.parent?.[zP];
        if (sP?.isStreamCollection) return this.unmarkVisible(AP), this.iterable && !RP && rA(this.items, this.items.indexOf(PP)),
          function(PP, JP, RP, AP, sP) {
            const SP = PP._stream;
            if (void 0 === SP) return !1;
            const GP = SP.pendingByView.get(JP);
            if (GP?.has(AP)) return GP.delete(AP), !1;
            const lP = SP.sentByView.get(JP);
            if (lP?.has(AP)) {
              lP.delete(AP);
              let PP = sP.get(RP);
              return void 0 === PP && (PP = new Map, sP.set(RP, PP)), PP.set(AP, fP.DELETE), !0
            }
          }(AP.parent, this.id, AP.parent[GP], AP.parentIndex, this.changes), this._recursiveDeleteVisibleChangeTree(AP), this;
        if (AP.isStreamCollection) {
          this.unmarkVisible(AP), this.iterable && !RP && rA(this.items, this.items.indexOf(PP));
          const JP = AP.ref,
            sP = JP._stream;
          if (void 0 !== sP) {
            sP.pendingByView.get(this.id)?.clear();
            const PP = sP.sentByView.get(this.id);
            if (void 0 !== PP && PP.size > 0) {
              const RP = JP[GP];
              let AP = this.changes.get(RP);
              void 0 === AP && (AP = new Map, this.changes.set(RP, AP));
              for (const JP of PP) AP.set(JP, fP.DELETE);
              PP.clear()
            }
          }
          return this
        }
        this.unmarkVisible(AP), this.iterable && !RP && rA(this.items, this.items.indexOf(PP));
        const SP = AP.ref,
          lP = SP.constructor[Symbol.metadata],
          wP = SP[GP];
        this._touchAncestorsOf(AP);
        let IP = this.changes.get(wP);
        if (void 0 === IP && (IP = new Map, this.changes.set(wP, IP)), JP === yA) {
          const PP = AP.parent;
          if (PP && !UJ.isValidInstance(PP) && AP.isFiltered) {
            const JP = sP.isArray ? AP : AP.parentIndex,
              RP = PP[GP];
            let SP = this.changes.get(RP);
            void 0 === SP ? (SP = new Map, this.changes.set(RP, SP)) : SP.get(JP) === fP.ADD && this._dropPendingEntries(AP), SP.set(JP, fP.DELETE), this._recursiveDeleteVisibleChangeTree(AP)
          } else lP?.[WP]?.forEach((PP => this._removeViewField(AP, IP, PP)))
        } else {
          const PP = lP?.[mP];
          if (void 0 !== PP)
            for (let RP = JP; RP > 0; RP &= RP - 1) PP[RP & -RP]?.forEach((PP => this._removeViewField(AP, IP, PP)))
        }
        return void 0 === JP ? this.removeAllTagsOnTree(AP) : this.removeTag(AP, JP), this
      }
      has(PP) {
        return this.isVisible(PP[zP])
      }
      hasTag(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : yA;
        return this.hasTagOnTree(PP[zP], JP)
      }
      subscribe(PP, JP) {
        const RP = PP?.[zP];
        if (!RP) return console.warn(`StateView#subscribe(): expected a Schema collection, received ${NA(PP)}`), this;
        if (void 0 === this._root && void 0 !== RP.root && this._bindRoot(RP.root), void 0 !== JP)
          if (RP.isStreamCollection) {
            const RP = YJ(PP);
            null === JP ? RP.priorityByView?.delete(this.id) : (RP.priorityByView ??= new Map).set(this.id, JP)
          } else {
            const JP = PP?.constructor?.name ?? "collection",
              AP = RP.parent;
            if (void 0 === AP) console.warn(`StateView#subscribe(): \`priority\` ignored \u2014 this ${JP} is not attached to a state yet, so it cannot be identified as a stream. Subscribe after assigning it to the state.`);
            else {
              const PP = AP?.constructor?.[Symbol.metadata]?.[RP.parentIndex]?.name,
                fP = PP ? `${AP.constructor.name}#${PP}` : JP;
              console.warn(`StateView#subscribe(): \`priority\` ignored \u2014 ${fP} is a ${JP}, not a streaming collection. Declare the field with .stream() (e.g. t.map(X).stream()) or use t.stream(X) to enable priority batching.`)
            }
          } if (this.isSubscribed(RP)) return this;
        const AP = void 0 !== RP.parent && !this.isVisible(RP);
        if (AP ? (this.addParentOf(RP, yA), this._add(PP, yA, !1, !1)) : this.markVisible(RP), this._setSubscribed(RP), RP.isStreamCollection) {
          const JP = PP;
          RP.forEachChild(((PP, RP) => {
            rJ(JP, this.id, RP)
          }))
        } else AP || RP.forEachChild((PP => {
          this.markVisible(PP)
        }));
        return this
      }
      unsubscribe(PP) {
        const JP = PP?.[zP];
        if (!JP) return console.warn(`StateView#unsubscribe(): expected a Schema collection, received ${NA(PP)}`), this;
        if (!this.isSubscribed(JP)) return this;
        this._clearSubscribed(JP);
        const RP = JP.ref[GP];
        if (JP.isStreamCollection) {
          const JP = PP._stream;
          if (void 0 !== JP) {
            JP.pendingByView.get(this.id)?.clear();
            const PP = JP.sentByView.get(this.id);
            if (void 0 !== PP && PP.size > 0) {
              let JP = this.changes.get(RP);
              void 0 === JP && (JP = new Map, this.changes.set(RP, JP));
              for (const RP of PP) JP.set(RP, fP.DELETE);
              PP.clear()
            }
          }
        } else {
          const PP = JP.isArray;
          let AP = this.changes.get(RP);
          JP.forEachChild(((JP, sP) => {
            void 0 === AP && (AP = new Map, this.changes.set(RP, AP)), AP.set(PP ? JP : sP, fP.DELETE), this.unmarkVisible(JP)
          }))
        }
        return this.unmarkVisible(JP), this
      }
      clear() {
        if (!this.iterable) throw new Error("StateView#clear() is only available for iterable StateView's. Use StateView(iterable: true) constructor.");
        for (let PP = 0, JP = this.items.length; PP < JP; PP++) this.remove(this.items[PP], yA, !0);
        this.items.length = 0
      }
      isChangeTreeVisible(PP) {
        let JP = this.isVisible(PP);
        if (!JP && PP.isVisibilitySharedWithParent)
          if (this.isVisible(PP.parent[zP])) this.markVisible(PP), JP = !0;
          else
            for (let RP = PP.extraParents; void 0 !== RP; RP = RP.next) {
              const AP = RP.ref[zP];
              if (AP.isFiltered && this.isVisible(AP)) {
                this.markVisible(PP), JP = !0;
                break
              }
            }
        return JP
      }
      _recursiveDeleteVisibleChangeTree(PP) {
        PP.forEachChild((PP => {
          this.unmarkVisible(PP), this._recursiveDeleteVisibleChangeTree(PP)
        }))
      }
      _dropPendingEntries(PP) {
        this.changes.delete(PP.ref[GP]), PP.forEachChild((PP => this._dropPendingEntries(PP)))
      }
      _removeViewField(PP, JP, RP) {
        const AP = JP.get(RP) === fP.ADD;
        JP.set(RP, fP.DELETE);
        const sP = PP.ref[PP.encDescriptor.names[RP]],
          SP = sP?.[zP];
        SP && (this.unmarkVisible(SP), this._recursiveDeleteVisibleChangeTree(SP), AP && this._dropPendingEntries(SP))
      }
    }

    function FA(PP) {
      PP.structSwitchEmitted || (PP.shouldEmitSwitch && (PP.buffer[PP.it.offset++] = 255, JJ.number(PP.buffer, PP.ref[GP], PP.it)), PP.structSwitchEmitted = !0)
    }

    function kA(PP, JP) {
      dA(PP, JP, fP.ADD)
    }

    function qA(PP, JP) {
      if (JP._fullSyncGen === PP.gen) return;
      JP._fullSyncGen = PP.gen;
      if (!PP.hasView || PP.view.isChangeTreeVisible(JP)) {
        const RP = JP.encDescriptor;
        PP.changeTree = JP, PP.ref = JP.ref, PP.encoder = RP.encoder, PP.filter = RP.filter, PP.metadata = RP.metadata, PP.treeIsFiltered = JP.isFiltered, PP.isSchema = RP.isSchema, PP.filterBitmask = RP.filterBitmask, PP.tags = RP.tags, PP.structSwitchEmitted = !1, PP.shouldEmitSwitch = PP.hasView || PP.it.offset > PP.initialOffset || JP !== PP.rootChangeTree, JP.isArray && JP.collDirty.size > 0 && (JP.flags |= 512), fR(JP, PP, kA)
      }
      xR(JP, PP, eA)
    }

    function eA(PP, JP, RP) {
      qA(PP, JP)
    }

    function dA(PP, JP, RP) {
      if (JP < 0) {
        if (PP.treeIsFiltered !== PP.emitFiltered) return;
        return FA(PP), void(PP.buffer[PP.it.offset++] = 255 & Math.abs(JP))
      }
      if ((PP.isSchema ? PP.treeIsFiltered || (JP < 32 ? 0 !== (PP.filterBitmask & 1 << JP) : void 0 !== PP.tags[JP]) : PP.treeIsFiltered) !== PP.emitFiltered) return;
      const AP = PP.isEncodeAll ? fP.ADD : RP;
      void 0 !== AP && (void 0 === PP.filter || PP.filter(PP.ref, JP, PP.view)) && (FA(PP), PP.encoder(PP.self, PP.buffer, PP.changeTree, JP, AP, PP.it, PP.isEncodeAll, PP.hasView, PP.metadata))
    }

    function KA(PP, JP) {
      const RP = new Uint8Array(PP.length + JP.length);
      return RP.set(PP, 0), RP.set(JP, PP.length), RP
    }
    class BA {
      static BUFFER_SIZE = 16384;
      sharedBuffer = new Uint8Array(BA.BUFFER_SIZE);
      context;
      state;
      root;
      constructor(PP, JP) {
        this.context = eJ.cache(PP.constructor), this.root = JP ?? new OA(this.context), this.setState(PP)
      }
      setState(PP) {
        this.state = PP, this.state[zP].setRoot(this.root)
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
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          JP = arguments.length > 1 ? arguments[1] : void 0,
          RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.sharedBuffer,
          AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : PP.offset;
        return this._encodeChannel(PP, JP, RP, AP, !1)
      }
      encodeUnreliable() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          JP = arguments.length > 1 ? arguments[1] : void 0,
          RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.sharedBuffer,
          AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : PP.offset;
        return this._encodeChannel(PP, JP, RP, AP, !0)
      }
      _encodeChannel(PP, JP, RP, AP, fP) {
        this.root.pendingFilterRefresh.length > 0 && SR(this.root);
        const sP = void 0 !== JP,
          SP = this.state[zP],
          GP = this._encodeCtx;
        GP.self = this, GP.buffer = RP, GP.it = PP, GP.view = JP, GP.isEncodeAll = !1, GP.hasView = sP, GP.emitFiltered = sP;
        let lP = fP ? this.root.unreliableChanges : this.root.changes;
        for (; lP = lP.next;) {
          const RP = lP.changeTree;
          if (sP && !JP.isChangeTreeVisible(RP)) continue;
          const wP = fP ? RP.unreliableRecorder : RP;
          if (!wP || !wP.has()) continue;
          const IP = RP.encDescriptor;
          GP.changeTree = RP, GP.ref = RP.ref, GP.encoder = IP.encoder, GP.filter = IP.filter, GP.metadata = IP.metadata, GP.treeIsFiltered = RP.isFiltered, GP.isSchema = IP.isSchema, GP.filterBitmask = IP.filterBitmask, GP.tags = IP.tags, GP.structSwitchEmitted = !1, GP.isRootTree = RP === SP, GP.shouldEmitSwitch = sP || PP.offset > AP || !GP.isRootTree, wP.forEachWithCtx(GP, dA)
        }
        return fP || sP || !this._isStreamBroadcastMode || this._emitStreamBroadcast(RP, PP), PP.offset > RP.byteLength ? (RP = this._resizeBuffer(RP, PP.offset), PP.offset = AP, this._encodeChannel(PP, JP, RP, AP, fP)) : RP.subarray(0, PP.offset)
      }
      encodeFullSync(PP, JP, RP, AP) {
        let fP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : PP.offset;
        this.root.pendingFilterRefresh.length > 0 && SR(this.root);
        const sP = void 0 !== AP,
          SP = this.state[zP],
          GP = this._encodeCtx;
        return GP.self = this, GP.buffer = JP, GP.it = PP, GP.view = AP, GP.isEncodeAll = !0, GP.hasView = sP, GP.emitFiltered = RP, GP.gen = ++this._fullSyncGen, GP.initialOffset = fP, GP.rootChangeTree = SP, qA(GP, SP), PP.offset > JP.byteLength ? (JP = this._resizeBuffer(JP, PP.offset), PP.offset = fP, this.encodeFullSync(PP, JP, RP, AP, fP)) : JP.subarray(0, PP.offset)
      }
      _resizeBuffer(PP, JP) {
        const RP = Math.ceil(JP / BA.BUFFER_SIZE) * BA.BUFFER_SIZE,
          AP = new Uint8Array(RP);
        return AP.set(PP), PP === this.sharedBuffer && (this.sharedBuffer = AP), AP
      }
      encodeAll() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.sharedBuffer;
        return this.encodeFullSync(PP, JP, !1)
      }
      encodeAllView(PP, JP, RP) {
        let AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer;
        const fP = RP.offset;
        return AP = this.encodeFullSync(RP, AP, !0, PP, fP), KA(AP.subarray(0, JP), AP.subarray(fP, RP.offset))
      }
      ensureCapacity(PP, JP) {
        if (JP + BA.BUFFER_SIZE <= PP.byteLength) return PP;
        const RP = Math.ceil((JP + BA.BUFFER_SIZE) / BA.BUFFER_SIZE) * BA.BUFFER_SIZE,
          AP = new Uint8Array(RP);
        return AP.set(PP.subarray(0, JP)), PP === this.sharedBuffer && (this.sharedBuffer = AP), AP
      }
      encodeView(PP, JP, RP) {
        let AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer,
          sP = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        const SP = RP.offset;
        this._emitStreamPriority(PP);
        for (const lP of PP.changes.keys()) {
          const JP = PP.changes.get(lP),
            sP = this.root.changeTrees[lP];
          if (void 0 === sP) {
            PP.changes.delete(lP);
            continue
          }
          if (0 === JP.size) continue;
          const SP = sP.encDescriptor,
            wP = SP.encoder,
            IP = SP.metadata,
            gP = sP.ref,
            vP = sP.refTarget;
          AP = this.ensureCapacity(AP, RP.offset), AP[RP.offset++] = 255, JJ.number(AP, gP[GP], RP);
          for (const [lP, yP] of JP) {
            let JP;
            if (-1 === lP) {
              const PP = vP.tmpItems,
                JP = vP.deletedIndexes;
              for (let SP = 0; SP < PP.length; SP++) void 0 !== PP[SP] && !0 !== JP[SP] && wP(this, AP, sP, SP, fP.ADD, RP, !1, !0, IP);
              continue
            }
            if ("number" === typeof lP) JP = lP;
            else {
              const RP = lP.indexInParent(gP);
              if (void 0 === RP) continue;
              if (JP = RP, yP === fP.ADD && sP.getChange(JP) === fP.DELETE) {
                PP.changes.delete(lP.ref[GP]);
                continue
              }
            }
            wP(this, AP, sP, JP, void 0 !== vP[jP](JP) && yP || fP.DELETE, RP, !1, !0, IP)
          }
        }
        return PP.changes.clear(), AP = this.encode(RP, PP, AP), sP ? KA(AP.subarray(0, JP), AP.subarray(SP, RP.offset)) : AP.subarray(SP, RP.offset)
      }
      encodeUnreliableView(PP, JP, RP) {
        let AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer;
        const fP = RP.offset;
        return AP = this.encodeUnreliable(RP, PP, AP, fP), KA(AP.subarray(0, JP), AP.subarray(fP, RP.offset))
      }
      _emitStreamBroadcast(PP, JP) {
        const RP = this.root.streamTrees;
        for (const AP of RP) {
          const RP = AP,
            sP = RP[zP],
            SP = RP[GP];
          if (void 0 === SP) continue;
          const lP = RP._stream,
            wP = lP.broadcastDeletes,
            IP = lP.broadcastPending,
            gP = lP.sentBroadcast,
            vP = wP.size > 0,
            yP = IP.size > 0,
            pP = sP.encDescriptor,
            xP = pP.encoder,
            LP = pP.metadata;
          if (vP || yP) {
            if (PP[JP.offset++] = 255, JJ.number(PP, SP, JP), vP) {
              for (const RP of wP) xP(this, PP, sP, RP, fP.DELETE, JP, !1, !1, LP);
              wP.clear()
            }
            const AP = lP.maxPerTick,
              yP = [];
            let pP = 0;
            const HP = [];
            for (const SP of IP) {
              if (pP >= AP) break;
              const GP = RP[jP](SP);
              void 0 !== GP ? (xP(this, PP, sP, SP, fP.ADD, JP, !1, !1, LP), gP.add(SP), yP.push(GP), HP.push(SP), pP++) : HP.push(SP)
            }
            for (const PP of HP) IP.delete(PP);
            for (const RP of yP) {
              const AP = RP[zP];
              if (void 0 === AP) continue;
              const sP = RP[GP];
              if (void 0 === sP) continue;
              PP[JP.offset++] = 255, JJ.number(PP, sP, JP);
              const SP = AP.encDescriptor,
                lP = SP.encoder,
                wP = SP.metadata;
              AP.forEachLive((RP => {
                UJ.hasUnreliableAtIndex(wP, RP) || lP(this, PP, AP, RP, fP.ADD, JP, !1, !1, wP)
              }))
            }
          }
          for (const AP of gP) {
            const fP = RP[jP](AP);
            if (void 0 === fP) continue;
            const sP = fP[zP];
            if (void 0 === sP || !sP.has()) continue;
            const SP = fP[GP];
            if (void 0 === SP) continue;
            PP[JP.offset++] = 255, JJ.number(PP, SP, JP);
            const lP = sP.encDescriptor,
              wP = lP.encoder,
              IP = lP.metadata;
            sP.forEach(((RP, AP) => {
              RP < 0 || UJ.hasUnreliableAtIndex(IP, RP) || wP(this, PP, sP, RP, AP, JP, !1, !1, IP)
            }))
          }
        }
      }
      _emitStreamPriority(PP) {
        const JP = this.root.streamTrees;
        if (0 === JP.size) return;
        const RP = PP.id;
        for (const AP of JP) {
          const JP = AP,
            sP = JP._stream,
            SP = sP.pendingByView.get(RP);
          if (void 0 === SP || 0 === SP.size) continue;
          const lP = sP.priorityByView?.get(RP),
            wP = void 0 !== lP,
            IP = sP.priority,
            gP = sP.maxPerTick,
            vP = [],
            yP = [];
          if (wP || void 0 !== IP) {
            const RP = [],
              AP = [];
            let fP = 0;
            for (const sP of SP) {
              const SP = JP[jP](sP);
              if (void 0 === SP) {
                yP.push(sP);
                continue
              }
              const GP = wP ? lP(SP) : IP(PP, SP);
              if (fP < gP) {
                let PP = fP++;
                for (; PP > 0 && AP[PP - 1] < GP;) AP[PP] = AP[PP - 1], RP[PP] = RP[PP - 1], PP--;
                AP[PP] = GP, RP[PP] = sP
              } else if (GP > AP[gP - 1]) {
                let PP = gP - 1;
                for (; PP > 0 && AP[PP - 1] < GP;) AP[PP] = AP[PP - 1], RP[PP] = RP[PP - 1], PP--;
                AP[PP] = GP, RP[PP] = sP
              }
            }
            for (let PP = 0; PP < fP; PP++) vP.push(RP[PP])
          } else
            for (const PP of SP) {
              if (vP.length >= gP) break;
              vP.push(PP)
            }
          for (const PP of yP) SP.delete(PP);
          const pP = vP.length;
          let xP = sP.sentByView.get(RP);
          void 0 === xP && (xP = new Set, sP.sentByView.set(RP, xP));
          for (let RP = 0; RP < pP; RP++) {
            const AP = vP[RP],
              sP = JP[jP](AP);
            if (void 0 === sP) {
              SP.delete(AP);
              continue
            }
            PP._addImmediate(sP);
            const lP = sP[zP];
            if (void 0 !== lP) {
              const JP = sP[GP];
              let RP = PP.changes.get(JP);
              void 0 === RP && (RP = new Map, PP.changes.set(JP, RP));
              const AP = lP.metadata;
              lP.forEachLive((PP => {
                UJ.hasUnreliableAtIndex(AP, PP) || RP.set(PP, fP.ADD)
              }))
            }
            SP.delete(AP), xP.add(AP)
          }
        }
      }
      discardChanges() {
        const PP = this.root.changes;
        let JP = PP.next;
        const RP = this.root;
        for (; JP;) {
          const PP = JP.next;
          JP.changeTree.endEncode(), RP.releaseNode(JP), JP = PP
        }
        PP.next = void 0, PP.tail = void 0
      }
      discardUnreliableChanges() {
        const PP = this.root.unreliableChanges;
        let JP = PP.next;
        const RP = this.root;
        for (; JP;) {
          const PP = JP.next;
          JP.changeTree.endEncodeUnreliable(), RP.releaseNode(JP), JP = PP
        }
        PP.next = void 0, PP.tail = void 0
      }
      tryEncodeTypeId(PP, JP, RP, AP) {
        const fP = this.context.getTypeId(JP),
          sP = this.context.getTypeId(RP);
        void 0 !== sP ? fP !== sP && (PP[AP.offset++] = 213, JJ.number(PP, sP, AP)) : console.warn(`@colyseus/schema WARNING: Class "${RP.name}" is not registered on TypeRegistry - Please either tag the class with @entity or define a @type() field.`)
      }
      get hasChanges() {
        return void 0 !== this.root.changes.next || this._hasStreamBacklog()
      }
      get _isStreamBroadcastMode() {
        return 0 === this.root.activeViews.size && this.root.streamTrees.size > 0
      }
      _hasStreamBacklog() {
        const PP = this.root;
        if (0 === PP.streamTrees.size) return !1;
        const JP = 0 === PP.activeViews.size;
        for (const RP of PP.streamTrees)
          if (JP ? OJ(RP) : mJ(RP, PP)) return !0;
        return !1
      }
      get hasUnreliableChanges() {
        return void 0 !== this.root.unreliableChanges.next
      }
    }
    class QA extends Error {
      constructor(PP) {
        super(PP), this.name = "DecodingWarning"
      }
    }
    const CA = {
      value: 0,
      enumerable: !1,
      writable: !0
    };
    class MA {
      refs = new Map;
      refCount = {};
      deletedRefs = new Set;
      callbacks = {};
      nextUniqueId = 0;
      getNextUniqueId() {
        return this.nextUniqueId++
      }
      addRef(PP, JP) {
        let RP = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this.refs.set(PP, JP), void 0 === JP[GP] ? (CA.value = PP, Object.defineProperty(JP, GP, CA)) : JP[GP] !== PP && (JP[GP] = PP), RP && (this.refCount[PP] = (this.refCount[PP] || 0) + 1), this.deletedRefs.has(PP) && this.deletedRefs.delete(PP)
      }
      removeRef(PP) {
        const JP = this.refCount[PP];
        if (void 0 !== JP)
          if (0 !== JP)(this.refCount[PP] = JP - 1) <= 0 && this.deletedRefs.add(PP);
          else try {
            const JP = this.refs.get(PP);
            throw new QA(`trying to remove refId '${PP}' with 0 refCount (${JP.constructor.name}: ${JSON.stringify(JP)})`)
          } catch (sf) {
            console.warn(sf)
          } else try {
            throw new QA("trying to remove refId that doesn't exist: " + PP)
          } catch (sf) {
            console.warn(sf)
          }
      }
      clearRefs() {
        this.refs.clear(), this.deletedRefs.clear(), this.callbacks = {}, this.refCount = {}
      }
      garbageCollectDeletedRefs() {
        this.deletedRefs.forEach((PP => {
          if (this.refCount[PP] > 0) return;
          const JP = this.refs.get(PP),
            RP = JP.constructor[Symbol.metadata];
          if (null != RP)
            for (const AP in RP) {
              const PP = JP[RP[AP].name];
              if ("object" === typeof PP && PP) {
                const JP = PP[GP];
                void 0 === JP || this.deletedRefs.has(JP) || this.removeRef(JP)
              }
            } else "function" === typeof JP[pP] && Array.from(JP.values()).forEach((PP => {
              const JP = PP[GP];
              void 0 === JP || this.deletedRefs.has(JP) || this.removeRef(JP)
            }));
          this.refs.delete(PP), delete this.refCount[PP], delete this.callbacks[PP]
        })), this.deletedRefs.clear()
      }
      addCallback(PP, JP, RP) {
        if (void 0 === PP) {
          const PP = "number" === typeof JP ? fP[JP] : JP;
          throw new Error(`Can't addCallback on '${PP}' (refId is undefined)`)
        }
        return this.callbacks[PP] || (this.callbacks[PP] = {}), this.callbacks[PP][JP] || (this.callbacks[PP][JP] = []), this.callbacks[PP][JP].push(RP), () => this.removeCallback(PP, JP, RP)
      }
      removeCallback(PP, JP, RP) {
        const AP = this.callbacks?.[PP]?.[JP]?.indexOf(RP);
        void 0 !== AP && -1 !== AP && rA(this.callbacks[PP][JP], AP)
      }
    }
    class UA {
      context;
      state;
      root;
      currentRefId = 0;
      qB;
      resyncVisited = null;
      resyncDamaged = !1;
      constructor(PP, JP) {
        this.setState(PP), this.context = JP || new eJ(PP.constructor)
      }
      setState(PP) {
        this.state = PP, this.root = new MA, this.root.addRef(0, PP)
      }
      decode(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
            offset: 0
          },
          RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.state;
        const fP = void 0 !== this.qB ? [] : null,
          sP = this.root,
          SP = PP.byteLength;
        let GP = RP.constructor[IP];
        for (this.currentRefId = 0; JP.offset < SP;) {
          if (PP[JP.offset] == AP) {
            JP.offset++, RP[ZP]?.();
            const AP = HJ.number(PP, JP),
              fP = sP.refs.get(AP);
            fP ? (RP = fP, GP = RP.constructor[IP], this.currentRefId = AP) : (console.error(`"refId" not found: ${AP}`, {
              previousRef: RP,
              previousRefId: this.currentRefId
            }), console.warn("Please report this issue to the developers."), this.skipCurrentStructure(PP, JP, SP));
            continue
          } - 1 !== GP(this, PP, JP, RP, fP) || (console.warn("@colyseus/schema: definition mismatch"), this.skipCurrentStructure(PP, JP, SP))
        }
        return RP[ZP]?.(), null !== this.resyncVisited && function(PP, JP) {
          PP.resyncDamaged ? console.warn("@colyseus/schema: resync sweep skipped \u2014 parts of the payload could not be decoded. Stale entries may persist until the next resync.") : eR(PP, PP.state, new Set, JP)
        }(this, fP), null !== fP && this.qB?.(fP), sP.garbageCollectDeletedRefs(), fP
      }
      decodeResync(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
          offset: 0
        };
        this.resyncVisited = new Map, this.resyncDamaged = !1;
        try {
          return this.decode(PP, JP)
        } finally {
          this.resyncVisited = null
        }
      }
      skipCurrentStructure(PP, JP, RP) {
        null !== this.resyncVisited && (this.resyncDamaged = !0);
        const fP = {
          offset: JP.offset
        };
        for (; JP.offset < RP && (PP[JP.offset] !== AP || (fP.offset = JP.offset + 1, !this.root.refs.has(HJ.number(PP, fP))));) JP.offset++
      }
      getInstanceType(PP, JP, RP) {
        let AP;
        if (213 === PP[JP.offset]) {
          JP.offset++;
          const RP = HJ.number(PP, JP);
          AP = this.context.get(RP)
        }
        return AP || RP
      }
      createInstanceOfType(PP) {
        return PP.initializeForDecoder()
      }
      removeChildRefs(PP, JP) {
        const RP = "string" !== typeof PP[pP],
          AP = PP[GP];
        PP.forEach(((sP, SP) => {
          JP?.push({
            ref: PP,
            refId: AP,
            op: fP.DELETE,
            field: SP,
            value: void 0,
            previousValue: sP
          }), RP && this.root.removeRef(sP[GP])
        }))
      }
    }
    const tA = YA({
        min: vA.float64(),
        max: vA.float64(),
        bits: vA.uint8(),
        mode: vA.uint8()
      }, "QuantizedDescriptor"),
      bA = YA({
        name: vA.string(),
        type: vA.string(),
        referencedType: vA.number(),
        childPrimitive: vA.string(),
        quantized: vA.ref(tA).optional()
      }, "ReflectionField"),
      VA = YA({
        id: vA.number(),
        extendsId: vA.number(),
        fields: vA.array(bA)
      }, "ReflectionType"),
      EA = YA({
        types: vA.array(VA),
        rootType: vA.number()
      }, "Reflection");

    function uA(PP) {
      const JP = PP.root,
        RP = JP.callbacks,
        AP = new WeakMap;
      let sP;

      function SP(PP, RP) {
        let wP = RP.instance?.constructor[Symbol.metadata] || PP,
          IP = RP.instance && "function" === typeof RP.instance.forEach || PP && !WA.is(PP);
        if (wP && !IP) {
          const PP = function(PP, fP, SP, lP) {
            return lP && void 0 !== RP.instance[fP] && !AP.has(sP) && SP(RP.instance[fP], void 0), JP.addCallback(PP[GP], fP, SP)
          };
          return new Proxy({
            listen: function(JP, fP) {
              let SP = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
              if (RP.instance) return PP(RP.instance, JP, fP, SP);
              {
                let GP = () => {};
                return RP.onInstanceAvailable(((RP, lP) => {
                  GP = PP(RP, JP, fP, SP && lP && !AP.has(sP))
                })), () => GP()
              }
            },
            onChange: function(PP) {
              return JP.addCallback(RP.instance[GP], fP.REPLACE, PP)
            },
            bindTo: function(PP, AP) {
              return AP || (AP = Object.keys(wP).map((PP => wP[PP].name))), JP.addCallback(RP.instance[GP], fP.REPLACE, (() => {
                AP.forEach((JP => PP[JP] = RP.instance[JP]))
              }))
            }
          }, {
            get(PP, JP) {
              const AP = wP[wP[JP]];
              if (AP) {
                const PP = RP.instance?.[JP],
                  fP = AP => {
                    const fP = lP(RP.instance).listen(JP, ((PP, JP) => {
                      AP(PP, !1), fP?.()
                    }), !1);
                    void 0 !== PP?.[GP] && AP(PP, !0)
                  };
                return SP(AP.type, {
                  instance: void 0 !== PP?.[GP] && PP,
                  parentInstance: RP.instance,
                  onInstanceAvailable: fP
                })
              }
              return PP[JP]
            },
            has: (PP, JP) => void 0 !== wP[JP],
            set(PP, JP, RP) {
              throw new Error("not allowed")
            },
            deleteProperty(PP, JP) {
              throw new Error("not allowed")
            }
          })
        } {
          const PP = function(PP, RP, SP) {
              return SP && PP.forEach(((PP, JP) => RP(PP, JP))), JP.addCallback(PP[GP], fP.ADD, ((PP, JP) => {
                AP.set(RP, !0), sP = RP, RP(PP, JP), AP.delete(RP), sP = void 0
              }))
            },
            SP = function(PP, RP) {
              return JP.addCallback(PP[GP], fP.DELETE, RP)
            },
            lP = function(PP, RP) {
              return JP.addCallback(PP[GP], fP.REPLACE, RP)
            };
          return new Proxy({
            RY: function(JP) {
              let fP = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
              if (RP.instance) return PP(RP.instance, JP, fP && !AP.has(sP));
              if (RP.onInstanceAvailable) {
                let SP = () => {};
                return RP.onInstanceAvailable(((RP, GP) => {
                  SP = PP(RP, JP, fP && GP && !AP.has(sP))
                })), () => SP()
              }
            },
            WK: function(PP) {
              if (RP.instance) return SP(RP.instance, PP);
              if (RP.onInstanceAvailable) {
                let JP = () => {};
                return RP.onInstanceAvailable((RP => {
                  JP = SP(RP, PP)
                })), () => JP()
              }
            },
            onChange: function(PP) {
              if (RP.instance) return lP(RP.instance, PP);
              if (RP.onInstanceAvailable) {
                let JP = () => {};
                return RP.onInstanceAvailable((RP => {
                  JP = lP(RP, PP)
                })), () => JP()
              }
            }
          }, {
            get(PP, JP) {
              if (!PP[JP]) throw new Error(`Can't access '${JP}' through callback proxy. access the instance directly.`);
              return PP[JP]
            },
            has: (PP, JP) => void 0 !== PP[JP],
            set(PP, JP, RP) {
              throw new Error("not allowed")
            },
            deleteProperty(PP, JP) {
              throw new Error("not allowed")
            }
          })
        }
      }

      function lP(PP) {
        return SP(void 0, {
          instance: PP
        })
      }
      return PP.qB = function(PP) {
        const JP = new Set;
        for (let AP = 0, sP = PP.length; AP < sP; AP++) {
          const sP = PP[AP],
            SP = sP.refId,
            lP = sP.ref,
            wP = RP[SP];
          if (wP) {
            if ((sP.op & fP.DELETE) === fP.DELETE && WA.isSchema(sP.previousValue)) {
              const PP = RP[sP.previousValue[GP]]?.[fP.DELETE];
              for (let JP = PP?.length - 1; JP >= 0; JP--) PP[JP]()
            }
            if (WA.isSchema(lP)) {
              if (!JP.has(SP)) {
                const PP = wP?.[fP.REPLACE];
                for (let JP = PP?.length - 1; JP >= 0; JP--) PP[JP]()
              }
              if (wP.hasOwnProperty(sP.field)) {
                const PP = wP[sP.field];
                for (let JP = PP?.length - 1; JP >= 0; JP--) PP[JP](sP.value, sP.previousValue)
              }
            } else {
              if ((sP.op & fP.DELETE) === fP.DELETE) {
                if (void 0 !== sP.previousValue) {
                  const PP = wP[fP.DELETE];
                  for (let JP = PP?.length - 1; JP >= 0; JP--) PP[JP](sP.previousValue, sP.dynamicIndex ?? sP.field)
                }
                if ((sP.op & fP.ADD) === fP.ADD) {
                  const PP = wP[fP.ADD];
                  for (let JP = PP?.length - 1; JP >= 0; JP--) PP[JP](sP.value, sP.dynamicIndex ?? sP.field)
                }
              } else if ((sP.op & fP.ADD) === fP.ADD && sP.previousValue !== sP.value) {
                const PP = wP[fP.ADD];
                for (let JP = PP?.length - 1; JP >= 0; JP--) PP[JP](sP.value, sP.dynamicIndex ?? sP.field)
              }
              if (sP.value !== sP.previousValue && (void 0 !== sP.value || void 0 !== sP.previousValue)) {
                const PP = wP[fP.REPLACE];
                for (let JP = PP?.length - 1; JP >= 0; JP--) PP[JP](sP.value, sP.dynamicIndex ?? sP.field)
              }
            }
            JP.add(SP)
          }
        }
      }, lP
    }

    function Pf(PP, JP) {
      PP.qB = JP
    }
    EA.encode = function(PP) {
      let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
        offset: 0
      };
      const RP = PP.context,
        AP = new EA,
        fP = new BA(AP),
        sP = RP.schemas.get(PP.state.constructor);
      sP > 0 && (AP.rootType = sP);
      const SP = new Set,
        GP = {},
        lP = PP => {
          if (void 0 === PP.extendsId || SP.has(PP.extendsId)) {
            SP.add(PP.id), AP.types.push(PP);
            const JP = GP[PP.id];
            void 0 !== JP && (delete GP[PP.id], JP.forEach((PP => lP(PP))))
          } else void 0 === GP[PP.extendsId] && (GP[PP.extendsId] = []), GP[PP.extendsId].push(PP)
        };
      RP.schemas.forEach(((PP, JP) => {
        const AP = new VA;
        AP.id = Number(PP);
        const fP = Object.getPrototypeOf(JP);
        fP !== WA && (AP.extendsId = RP.schemas.get(fP));
        const sP = JP[Symbol.metadata];
        if (sP !== fP[Symbol.metadata]) {
          const PP = sP[YP] ?? -1;
          for (let JP = 0; JP <= PP; JP++) {
            const PP = sP[JP];
            if (void 0 === PP) continue;
            const fP = PP.name;
            if (!Object.prototype.hasOwnProperty.call(sP, fP)) continue;
            const SP = new bA;
            let GP;
            if (SP.name = fP, "string" === typeof PP.type) GP = PP.type;
            else if (cJ(PP.type)) {
              const JP = PP.type.quantized;
              GP = "quantized";
              const RP = new tA;
              RP.min = JP.min, RP.max = JP.max, RP.bits = JP.bits, RP.mode = JP.wrap ? 1 : 0, SP.quantized = RP
            } else {
              let JP;
              WA.is(PP.type) ? (GP = "ref", JP = PP.type) : (GP = Object.keys(PP.type)[0], "string" === typeof PP.type[GP] ? SP.childPrimitive = PP.type[GP] : JP = PP.type[GP]), SP.referencedType = JP ? RP.getTypeId(JP) : -1
            }
            SP.type = GP, AP.fields.push(SP)
          }
        }
        lP(AP)
      }));
      for (const wP in GP) GP[wP].forEach((PP => AP.types.push(PP)));
      return fP.encodeAll(JP).slice(0, JP.offset)
    }, EA.decode = function(PP, JP) {
      const RP = new EA;
      new UA(RP).decode(PP, JP);
      const AP = new eJ;
      RP.types.forEach((PP => {
        const JP = AP.get(PP.extendsId) ?? WA,
          RP = class extends JP {};
        eJ.register(RP), AP.add(RP, PP.id)
      }), {});
      RP.types.forEach((PP => {
        const JP = AP.get(PP.id),
          fP = UJ.initialize(JP),
          sP = [];
        let SP = PP;
        do {
          sP.push(SP), SP = RP.types.find((PP => PP.id === SP.extendsId))
        } while (SP);
        let GP = 0;
        sP.reverse().forEach((PP => {
          ((PP, JP, RP) => {
            JP.fields.forEach(((JP, fP) => {
              const sP = RP + fP;
              if (void 0 !== JP.quantized) {
                const RP = JP.quantized;
                UJ.addField(PP, sP, JP.name, {
                  quantized: NJ({
                    min: RP.min,
                    max: RP.max,
                    bits: RP.bits,
                    mode: 1 === RP.mode ? "wrap" : "clamp"
                  })
                })
              } else if (void 0 !== JP.referencedType) {
                const RP = JP.type,
                  fP = AP.get(JP.referencedType) ?? JP.childPrimitive;
                "ref" === RP ? UJ.addField(PP, sP, JP.name, fP) : UJ.addField(PP, sP, JP.name, {
                  [RP]: fP
                })
              } else UJ.addField(PP, sP, JP.name, JP.type)
            }))
          })(fP, PP, GP), GP += PP.fields.length
        }))
      }));
      const fP = new(AP.get(RP.rootType || 0));
      return new UA(fP, AP)
    }, EA.makeEncodable = function(PP) {
      const JP = PP[Symbol.metadata];
      if (!JP) return PP;
      const RP = JP[YP];
      if (void 0 === RP) return PP;
      for (let AP = 0; AP <= RP; AP++) {
        const RP = JP[AP];
        RP && UJ.defineField(PP, JP, AP, RP.name, RP.type)
      }
      return Object.prototype.hasOwnProperty.call(PP, hP) && delete PP[hP], PP
    };
    class Jf {
      Lg;
      uniqueRefIds = new Set;
      isTriggering = !1;
      constructor(PP) {
        this.Lg = PP, this.Lg.qB = this.qB.bind(this)
      }
      get callbacks() {
        return this.Lg.root.callbacks
      }
      get state() {
        return this.Lg.state
      }
      addCallback(PP, JP, RP) {
        return this.Lg.root.addCallback(PP, JP, RP)
      }
      addCallbackOrWaitCollectionAvailable(PP, JP, RP, AP) {
        let sP = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          SP = () => {};
        const lP = () => SP(),
          wP = PP[JP];
        if (wP && void 0 !== wP[GP]) return sP = sP && !1 === this.isTriggering, RP === fP.ADD && sP && wP.forEach(((PP, JP) => {
          AP(PP, JP)
        })), this.addCallback(wP[GP], RP, AP);
        {
          let fP;
          return fP = this.addCallback(PP[GP], JP, ((PP, JP) => {
            null !== PP && void 0 !== PP && (fP(), SP = this.addCallback(PP[GP], RP, AP))
          })), SP = fP, lP
        }
      }
      listen() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.listenInstance(this.state, arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], arguments.length <= 2 ? void 0 : arguments[2]) : this.listenInstance(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], arguments.length <= 2 ? void 0 : arguments[2], arguments.length <= 3 ? void 0 : arguments[3])
      }
      listenInstance(PP, JP, RP) {
        let AP = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        AP = AP && !1 === this.isTriggering;
        const fP = PP[JP];
        return AP && null !== fP && void 0 !== fP && RP(fP, void 0), this.addCallback(PP[GP], JP, RP)
      }
      onChange() {
        if (2 === arguments.length && "string" !== typeof(arguments.length <= 0 ? void 0 : arguments[0])) {
          const PP = arguments.length <= 0 ? void 0 : arguments[0],
            JP = arguments.length <= 1 ? void 0 : arguments[1];
          return this.addCallback(PP[GP], fP.REPLACE, JP)
        }
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], fP.REPLACE, arguments.length <= 1 ? void 0 : arguments[1]) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], fP.REPLACE, arguments.length <= 2 ? void 0 : arguments[2])
      }
      RY() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], fP.ADD, arguments.length <= 1 ? void 0 : arguments[1], !1 !== (arguments.length <= 2 ? void 0 : arguments[2])) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], fP.ADD, arguments.length <= 2 ? void 0 : arguments[2], !1 !== (arguments.length <= 3 ? void 0 : arguments[3]))
      }
      WK() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], fP.DELETE, arguments.length <= 1 ? void 0 : arguments[1]) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], fP.DELETE, arguments.length <= 2 ? void 0 : arguments[2])
      }
      bindTo(PP, JP, RP) {
        let AP = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const sP = PP.constructor[Symbol.metadata];
        RP || (RP = Object.keys(sP).filter((PP => !isNaN(Number(PP)))).map((PP => sP[PP].name)));
        const SP = () => {
          for (const AP of RP) {
            const RP = PP[AP];
            void 0 !== RP && (JP[AP] = RP)
          }
        };
        return AP && SP(), this.addCallback(PP[GP], fP.REPLACE, SP)
      }
      qB(PP) {
        this.uniqueRefIds.clear(), this.isTriggering = !0;
        for (let JP = 0, RP = PP.length; JP < RP; JP++) {
          const RP = PP[JP],
            AP = RP.refId,
            sP = RP.ref,
            SP = this.callbacks[AP];
          if (SP) {
            if ((RP.op & fP.DELETE) === fP.DELETE && WA.isSchema(RP.previousValue)) {
              const PP = RP.previousValue[GP],
                JP = this.callbacks[PP]?.[fP.DELETE];
              if (JP)
                for (let RP = JP.length - 1; RP >= 0; RP--) try {
                  JP[RP]()
                } catch (sf) {
                  console.error(sf)
                }
            }
            if (WA.isSchema(sP)) {
              if (!this.uniqueRefIds.has(AP)) {
                const PP = SP[fP.REPLACE];
                if (PP)
                  for (let JP = PP.length - 1; JP >= 0; JP--) try {
                    PP[JP]()
                  } catch (sf) {
                    console.error(sf)
                  }
              }
              const PP = SP[RP.field];
              if (PP)
                for (let JP = PP.length - 1; JP >= 0; JP--) try {
                  PP[JP](RP.value, RP.previousValue)
                } catch (sf) {
                  console.error(sf)
                }
            } else {
              const PP = RP.dynamicIndex ?? RP.field;
              if ((RP.op & fP.DELETE) === fP.DELETE) {
                if (void 0 !== RP.previousValue) {
                  const JP = SP[fP.DELETE];
                  if (JP)
                    for (let AP = JP.length - 1; AP >= 0; AP--) try {
                      JP[AP](RP.previousValue, PP)
                    } catch (sf) {
                      console.error(sf)
                    }
                }
                if ((RP.op & fP.ADD) === fP.ADD) {
                  const JP = SP[fP.ADD];
                  if (JP)
                    for (let AP = JP.length - 1; AP >= 0; AP--) try {
                      JP[AP](RP.value, PP)
                    } catch (sf) {
                      console.error(sf)
                    }
                }
              } else if ((RP.op & fP.ADD) === fP.ADD && RP.previousValue !== RP.value) {
                const JP = SP[fP.ADD];
                if (JP)
                  for (let AP = JP.length - 1; AP >= 0; AP--) try {
                    JP[AP](RP.value, PP)
                  } catch (sf) {
                    console.error(sf)
                  }
              }
              if (RP.value !== RP.previousValue) {
                const JP = SP[fP.REPLACE];
                if (JP)
                  for (let AP = JP.length - 1; AP >= 0; AP--) try {
                    JP[AP](PP, RP.value)
                  } catch (sf) {
                    console.error(sf)
                  }
              }
            }
            this.uniqueRefIds.add(AP)
          }
        }
        this.isTriggering = !1
      }
    }
    const Rf = {
      get(PP) {
        if (PP instanceof UA) return new Jf(PP);
        if ("Lg" in PP.dL) return new Jf(PP.dL.Lg);
        throw new Error("Invalid room or decoder")
      },
      getLegacy(PP) {
        if (PP instanceof UA) return uA(PP);
        if ("Lg" in PP.dL) return uA(PP.dL.Lg);
        throw new Error("Invalid room or decoder")
      },
      getRawChanges: (PP, JP) => Pf(PP, JP)
    };
    class Af {
      _free = [];
      _factory;
      _maxSize;
      constructor(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this._factory = PP, this._maxSize = JP.maxSize ?? 1 / 0;
        const RP = JP.preallocate ?? 0;
        for (let AP = 0; AP < RP; AP++) this._free.push(PP())
      }
      acquire() {
        return this._free.length > 0 ? this._free.pop() : this._factory()
      }
      release(PP) {
        WA.reset(PP), this._free.length < this._maxSize && this._free.push(PP)
      }
      get size() {
        return this._free.length
      }
    }

    function ff(PP) {
      return new Af((() => new PP), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
    }
    DJ("map", {
      constructor: fA
    }), DJ("array", {
      constructor: RA
    }), DJ("set", {
      constructor: SA
    }), DJ("collection", {
      constructor: sA
    })
  },
  11517: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      __addDisposableResource: () => cP,
      __assign: () => sP,
      __asyncDelegator: () => aP,
      __asyncGenerator: () => hP,
      __asyncValues: () => YP,
      __await: () => TP,
      __awaiter: () => yP,
      __classPrivateFieldGet: () => XP,
      __classPrivateFieldIn: () => NP,
      __classPrivateFieldSet: () => oP,
      __createBinding: () => pP,
      __decorate: () => GP,
      __disposeResources: () => kP,
      __esDecorate: () => wP,
      __exportStar: () => xP,
      __extends: () => fP,
      __generator: () => zP,
      __importDefault: () => rP,
      __importStar: () => OP,
      __makeTemplateObject: () => iP,
      __metadata: () => vP,
      __param: () => lP,
      __propKey: () => gP,
      __read: () => HP,
      __rest: () => SP,
      __rewriteRelativeImportExtension: () => qP,
      __runInitializers: () => IP,
      __setFunctionName: () => jP,
      __spread: () => ZP,
      __spreadArray: () => DP,
      __spreadArrays: () => nP,
      __values: () => LP,
      default: () => eP
    });
    var AP = function(PP, JP) {
      return AP = Object.setPrototypeOf || {
        __proto__: []
      }
      instanceof Array && function(PP, JP) {
        PP.__proto__ = JP
      } || function(PP, JP) {
        for (var RP in JP) Object.prototype.hasOwnProperty.call(JP, RP) && (PP[RP] = JP[RP])
      }, AP(PP, JP)
    };

    function fP(PP, JP) {
      if ("function" !== typeof JP && null !== JP) throw new TypeError("Class extends value " + String(JP) + " is not a constructor or null");

      function RP() {
        this.constructor = PP
      }
      AP(PP, JP), PP.prototype = null === JP ? Object.create(JP) : (RP.prototype = JP.prototype, new RP)
    }
    var sP = function() {
      return sP = Object.assign || function(PP) {
        for (var JP, RP = 1, AP = arguments.length; RP < AP; RP++)
          for (var fP in JP = arguments[RP]) Object.prototype.hasOwnProperty.call(JP, fP) && (PP[fP] = JP[fP]);
        return PP
      }, sP.apply(this, arguments)
    };

    function SP(PP, JP) {
      var RP = {};
      for (var AP in PP) Object.prototype.hasOwnProperty.call(PP, AP) && JP.indexOf(AP) < 0 && (RP[AP] = PP[AP]);
      if (null != PP && "function" === typeof Object.getOwnPropertySymbols) {
        var fP = 0;
        for (AP = Object.getOwnPropertySymbols(PP); fP < AP.length; fP++) JP.indexOf(AP[fP]) < 0 && Object.prototype.propertyIsEnumerable.call(PP, AP[fP]) && (RP[AP[fP]] = PP[AP[fP]])
      }
      return RP
    }

    function GP(PP, JP, RP, AP) {
      var fP, sP = arguments.length,
        SP = sP < 3 ? JP : null === AP ? AP = Object.getOwnPropertyDescriptor(JP, RP) : AP;
      if ("object" === typeof Reflect && "function" === typeof Reflect.decorate) SP = Reflect.decorate(PP, JP, RP, AP);
      else
        for (var GP = PP.length - 1; GP >= 0; GP--)(fP = PP[GP]) && (SP = (sP < 3 ? fP(SP) : sP > 3 ? fP(JP, RP, SP) : fP(JP, RP)) || SP);
      return sP > 3 && SP && Object.defineProperty(JP, RP, SP), SP
    }

    function lP(PP, JP) {
      return function(RP, AP) {
        JP(RP, AP, PP)
      }
    }

    function wP(PP, JP, RP, AP, fP, sP) {
      function SP(PP) {
        if (void 0 !== PP && "function" !== typeof PP) throw new TypeError("Function expected");
        return PP
      }
      for (var GP, lP = AP.kind, wP = "getter" === lP ? "get" : "setter" === lP ? "set" : "value", IP = !JP && PP ? AP.static ? PP : PP.prototype : null, gP = JP || (IP ? Object.getOwnPropertyDescriptor(IP, AP.name) : {}), jP = !1, vP = RP.length - 1; vP >= 0; vP--) {
        var yP = {};
        for (var zP in AP) yP[zP] = "access" === zP ? {} : AP[zP];
        for (var zP in AP.access) yP.access[zP] = AP.access[zP];
        yP.addInitializer = function(PP) {
          if (jP) throw new TypeError("Cannot add initializers after decoration has completed");
          sP.push(SP(PP || null))
        };
        var pP = (0, RP[vP])("accessor" === lP ? {
          get: gP.get,
          set: gP.set
        } : gP[wP], yP);
        if ("accessor" === lP) {
          if (void 0 === pP) continue;
          if (null === pP || "object" !== typeof pP) throw new TypeError("Object expected");
          (GP = SP(pP.get)) && (gP.get = GP), (GP = SP(pP.set)) && (gP.set = GP), (GP = SP(pP.init)) && fP.unshift(GP)
        } else(GP = SP(pP)) && ("field" === lP ? fP.unshift(GP) : gP[wP] = GP)
      }
      IP && Object.defineProperty(IP, AP.name, gP), jP = !0
    }

    function IP(PP, JP, RP) {
      for (var AP = arguments.length > 2, fP = 0; fP < JP.length; fP++) RP = AP ? JP[fP].call(PP, RP) : JP[fP].call(PP);
      return AP ? RP : void 0
    }

    function gP(PP) {
      return "symbol" === typeof PP ? PP : "".concat(PP)
    }

    function jP(PP, JP, RP) {
      return "symbol" === typeof JP && (JP = JP.description ? "[".concat(JP.description, "]") : ""), Object.defineProperty(PP, "name", {
        configurable: !0,
        value: RP ? "".concat(RP, " ", JP) : JP
      })
    }

    function vP(PP, JP) {
      if ("object" === typeof Reflect && "function" === typeof Reflect.metadata) return Reflect.metadata(PP, JP)
    }

    function yP(PP, JP, RP, AP) {
      return new(RP || (RP = Promise))((function(fP, sP) {
        function SP(PP) {
          try {
            lP(AP.next(PP))
          } catch (JP) {
            sP(JP)
          }
        }

        function GP(PP) {
          try {
            lP(AP.throw(PP))
          } catch (JP) {
            sP(JP)
          }
        }

        function lP(PP) {
          var JP;
          PP.done ? fP(PP.value) : (JP = PP.value, JP instanceof RP ? JP : new RP((function(PP) {
            PP(JP)
          }))).then(SP, GP)
        }
        lP((AP = AP.apply(PP, JP || [])).next())
      }))
    }

    function zP(PP, JP) {
      var RP, AP, fP, sP = {
          label: 0,
          sent: function() {
            if (1 & fP[0]) throw fP[1];
            return fP[1]
          },
          trys: [],
          ops: []
        },
        SP = Object.create(("function" === typeof Iterator ? Iterator : Object).prototype);
      return SP.next = GP(0), SP.throw = GP(1), SP.return = GP(2), "function" === typeof Symbol && (SP[Symbol.iterator] = function() {
        return this
      }), SP;

      function GP(GP) {
        return function(lP) {
          return function(GP) {
            if (RP) throw new TypeError("Generator is already executing.");
            for (; SP && (SP = 0, GP[0] && (sP = 0)), sP;) try {
              if (RP = 1, AP && (fP = 2 & GP[0] ? AP.return : GP[0] ? AP.throw || ((fP = AP.return) && fP.call(AP), 0) : AP.next) && !(fP = fP.call(AP, GP[1])).done) return fP;
              switch (AP = 0, fP && (GP = [2 & GP[0], fP.value]), GP[0]) {
                case 0:
                case 1:
                  fP = GP;
                  break;
                case 4:
                  return sP.label++, {
                    value: GP[1],
                    done: !1
                  };
                case 5:
                  sP.label++, AP = GP[1], GP = [0];
                  continue;
                case 7:
                  GP = sP.ops.pop(), sP.trys.pop();
                  continue;
                default:
                  if (!(fP = (fP = sP.trys).length > 0 && fP[fP.length - 1]) && (6 === GP[0] || 2 === GP[0])) {
                    sP = 0;
                    continue
                  }
                  if (3 === GP[0] && (!fP || GP[1] > fP[0] && GP[1] < fP[3])) {
                    sP.label = GP[1];
                    break
                  }
                  if (6 === GP[0] && sP.label < fP[1]) {
                    sP.label = fP[1], fP = GP;
                    break
                  }
                  if (fP && sP.label < fP[2]) {
                    sP.label = fP[2], sP.ops.push(GP);
                    break
                  }
                  fP[2] && sP.ops.pop(), sP.trys.pop();
                  continue
              }
              GP = JP.call(PP, sP)
            } catch (lP) {
              GP = [6, lP], AP = 0
            } finally {
              RP = fP = 0
            }
            if (5 & GP[0]) throw GP[1];
            return {
              value: GP[0] ? GP[1] : void 0,
              done: !0
            }
          }([GP, lP])
        }
      }
    }
    var pP = Object.create ? function(PP, JP, RP, AP) {
      void 0 === AP && (AP = RP);
      var fP = Object.getOwnPropertyDescriptor(JP, RP);
      fP && !("get" in fP ? !JP.__esModule : fP.writable || fP.configurable) || (fP = {
        enumerable: !0,
        get: function() {
          return JP[RP]
        }
      }), Object.defineProperty(PP, AP, fP)
    } : function(PP, JP, RP, AP) {
      void 0 === AP && (AP = RP), PP[AP] = JP[RP]
    };

    function xP(PP, JP) {
      for (var RP in PP) "default" === RP || Object.prototype.hasOwnProperty.call(JP, RP) || pP(JP, PP, RP)
    }

    function LP(PP) {
      var JP = "function" === typeof Symbol && Symbol.iterator,
        RP = JP && PP[JP],
        AP = 0;
      if (RP) return RP.call(PP);
      if (PP && "number" === typeof PP.length) return {
        next: function() {
          return PP && AP >= PP.length && (PP = void 0), {
            value: PP && PP[AP++],
            done: !PP
          }
        }
      };
      throw new TypeError(JP ? "Object is not iterable." : "Symbol.iterator is not defined.")
    }

    function HP(PP, JP) {
      var RP = "function" === typeof Symbol && PP[Symbol.iterator];
      if (!RP) return PP;
      var AP, fP, sP = RP.call(PP),
        SP = [];
      try {
        for (;
          (void 0 === JP || JP-- > 0) && !(AP = sP.next()).done;) SP.push(AP.value)
      } catch (GP) {
        fP = {
          error: GP
        }
      } finally {
        try {
          AP && !AP.done && (RP = sP.return) && RP.call(sP)
        } finally {
          if (fP) throw fP.error
        }
      }
      return SP
    }

    function ZP() {
      for (var PP = [], JP = 0; JP < arguments.length; JP++) PP = PP.concat(HP(arguments[JP]));
      return PP
    }

    function nP() {
      for (var PP = 0, JP = 0, RP = arguments.length; JP < RP; JP++) PP += arguments[JP].length;
      var AP = Array(PP),
        fP = 0;
      for (JP = 0; JP < RP; JP++)
        for (var sP = arguments[JP], SP = 0, GP = sP.length; SP < GP; SP++, fP++) AP[fP] = sP[SP];
      return AP
    }

    function DP(PP, JP, RP) {
      if (RP || 2 === arguments.length)
        for (var AP, fP = 0, sP = JP.length; fP < sP; fP++) !AP && fP in JP || (AP || (AP = Array.prototype.slice.call(JP, 0, fP)), AP[fP] = JP[fP]);
      return PP.concat(AP || Array.prototype.slice.call(JP))
    }

    function TP(PP) {
      return this instanceof TP ? (this.v = PP, this) : new TP(PP)
    }

    function hP(PP, JP, RP) {
      if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
      var AP, fP = RP.apply(PP, JP || []),
        sP = [];
      return AP = Object.create(("function" === typeof AsyncIterator ? AsyncIterator : Object).prototype), SP("next"), SP("throw"), SP("return", (function(PP) {
        return function(JP) {
          return Promise.resolve(JP).then(PP, wP)
        }
      })), AP[Symbol.asyncIterator] = function() {
        return this
      }, AP;

      function SP(PP, JP) {
        fP[PP] && (AP[PP] = function(JP) {
          return new Promise((function(RP, AP) {
            sP.push([PP, JP, RP, AP]) > 1 || GP(PP, JP)
          }))
        }, JP && (AP[PP] = JP(AP[PP])))
      }

      function GP(PP, JP) {
        try {
          (RP = fP[PP](JP)).value instanceof TP ? Promise.resolve(RP.value.v).then(lP, wP) : IP(sP[0][2], RP)
        } catch (AP) {
          IP(sP[0][3], AP)
        }
        var RP
      }

      function lP(PP) {
        GP("next", PP)
      }

      function wP(PP) {
        GP("throw", PP)
      }

      function IP(PP, JP) {
        PP(JP), sP.shift(), sP.length && GP(sP[0][0], sP[0][1])
      }
    }

    function aP(PP) {
      var JP, RP;
      return JP = {}, AP("next"), AP("throw", (function(PP) {
        throw PP
      })), AP("return"), JP[Symbol.iterator] = function() {
        return this
      }, JP;

      function AP(AP, fP) {
        JP[AP] = PP[AP] ? function(JP) {
          return (RP = !RP) ? {
            value: TP(PP[AP](JP)),
            done: !1
          } : fP ? fP(JP) : JP
        } : fP
      }
    }

    function YP(PP) {
      if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
      var JP, RP = PP[Symbol.asyncIterator];
      return RP ? RP.call(PP) : (PP = LP(PP), JP = {}, AP("next"), AP("throw"), AP("return"), JP[Symbol.asyncIterator] = function() {
        return this
      }, JP);

      function AP(RP) {
        JP[RP] = PP[RP] && function(JP) {
          return new Promise((function(AP, fP) {
            (function(PP, JP, RP, AP) {
              Promise.resolve(AP).then((function(JP) {
                PP({
                  value: JP,
                  done: RP
                })
              }), JP)
            })(AP, fP, (JP = PP[RP](JP)).done, JP.value)
          }))
        }
      }
    }

    function iP(PP, JP) {
      return Object.defineProperty ? Object.defineProperty(PP, "raw", {
        value: JP
      }) : PP.raw = JP, PP
    }
    var WP = Object.create ? function(PP, JP) {
        Object.defineProperty(PP, "default", {
          enumerable: !0,
          value: JP
        })
      } : function(PP, JP) {
        PP.default = JP
      },
      mP = function(PP) {
        return mP = Object.getOwnPropertyNames || function(PP) {
          var JP = [];
          for (var RP in PP) Object.prototype.hasOwnProperty.call(PP, RP) && (JP[JP.length] = RP);
          return JP
        }, mP(PP)
      };

    function OP(PP) {
      if (PP && PP.__esModule) return PP;
      var JP = {};
      if (null != PP)
        for (var RP = mP(PP), AP = 0; AP < RP.length; AP++) "default" !== RP[AP] && pP(JP, PP, RP[AP]);
      return WP(JP, PP), JP
    }

    function rP(PP) {
      return PP && PP.__esModule ? PP : {
        default: PP
      }
    }

    function XP(PP, JP, RP, AP) {
      if ("a" === RP && !AP) throw new TypeError("Private accessor was defined without a getter");
      if ("function" === typeof JP ? PP !== JP || !AP : !JP.has(PP)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
      return "m" === RP ? AP : "a" === RP ? AP.call(PP) : AP ? AP.value : JP.get(PP)
    }

    function oP(PP, JP, RP, AP, fP) {
      if ("m" === AP) throw new TypeError("Private method is not writable");
      if ("a" === AP && !fP) throw new TypeError("Private accessor was defined without a setter");
      if ("function" === typeof JP ? PP !== JP || !fP : !JP.has(PP)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
      return "a" === AP ? fP.call(PP, RP) : fP ? fP.value = RP : JP.set(PP, RP), RP
    }

    function NP(PP, JP) {
      if (null === JP || "object" !== typeof JP && "function" !== typeof JP) throw new TypeError("Cannot use 'in' operator on non-object");
      return "function" === typeof PP ? JP === PP : PP.has(JP)
    }

    function cP(PP, JP, RP) {
      if (null !== JP && void 0 !== JP) {
        if ("object" !== typeof JP && "function" !== typeof JP) throw new TypeError("Object expected.");
        var AP, fP;
        if (RP) {
          if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
          AP = JP[Symbol.asyncDispose]
        }
        if (void 0 === AP) {
          if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
          AP = JP[Symbol.dispose], RP && (fP = AP)
        }
        if ("function" !== typeof AP) throw new TypeError("Object not disposable.");
        fP && (AP = function() {
          try {
            fP.call(this)
          } catch (PP) {
            return Promise.reject(PP)
          }
        }), PP.stack.push({
          value: JP,
          dispose: AP,
          async: RP
        })
      } else RP && PP.stack.push({
        async: !0
      });
      return JP
    }
    var FP = "function" === typeof SuppressedError ? SuppressedError : function(PP, JP, RP) {
      var AP = new Error(RP);
      return AP.name = "SuppressedError", AP.error = PP, AP.suppressed = JP, AP
    };

    function kP(PP) {
      function JP(JP) {
        PP.error = PP.hasError ? new FP(JP, PP.error, "An error was suppressed during disposal.") : JP, PP.hasError = !0
      }
      var RP, AP = 0;
      return function fP() {
        for (; RP = PP.stack.pop();) try {
          if (!RP.async && 1 === AP) return AP = 0, PP.stack.push(RP), Promise.resolve().then(fP);
          if (RP.dispose) {
            var sP = RP.dispose.call(RP.value);
            if (RP.async) return AP |= 2, Promise.resolve(sP).then(fP, (function(PP) {
              return JP(PP), fP()
            }))
          } else AP |= 1
        } catch (SP) {
          JP(SP)
        }
        if (1 === AP) return PP.hasError ? Promise.reject(PP.error) : Promise.resolve();
        if (PP.hasError) throw PP.error
      }()
    }

    function qP(PP, JP) {
      return "string" === typeof PP && /^\.\.?\//.test(PP) ? PP.replace(/\.(tsx)$|((?:\.d)?)((?:\.[^./]+?)?)\.([cm]?)ts$/i, (function(PP, RP, AP, fP, sP) {
        return RP ? JP ? ".jsx" : ".js" : !AP || fP && sP ? AP + fP + "." + sP.toLowerCase() + "js" : PP
      })) : PP
    }
    const eP = {
      __extends: fP,
      __assign: sP,
      __rest: SP,
      __decorate: GP,
      __param: lP,
      __esDecorate: wP,
      __runInitializers: IP,
      __propKey: gP,
      __setFunctionName: jP,
      __metadata: vP,
      __awaiter: yP,
      __generator: zP,
      __createBinding: pP,
      __exportStar: xP,
      __values: LP,
      __read: HP,
      __spread: ZP,
      __spreadArrays: nP,
      __spreadArray: DP,
      __await: TP,
      __asyncGenerator: hP,
      __asyncDelegator: aP,
      __asyncValues: YP,
      __makeTemplateObject: iP,
      __importStar: OP,
      __importDefault: rP,
      __classPrivateFieldGet: XP,
      __classPrivateFieldSet: oP,
      __classPrivateFieldIn: NP,
      __addDisposableResource: cP,
      __disposeResources: kP,
      __rewriteRelativeImportExtension: qP
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);