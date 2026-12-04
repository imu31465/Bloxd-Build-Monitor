export const id = 116;
export const ids = [116];
export const modules = {
  6512: (ss, Ms, qs) => {
    qs.d(Ms, {
      $b: () => sM,
      B: () => gs,
      Bb: () => ls,
      C: () => Ps,
      Cb: () => Ds,
      E: () => Ys,
      Eb: () => Ks,
      H: () => Us,
      Hb: () => Hs,
      Ib: () => As,
      J: () => MM,
      Kb: () => Ns,
      L: () => ds,
      Lb: () => Rs,
      O: () => os,
      Ob: () => Cs,
      Pb: () => es,
      Rb: () => Ss,
      S: () => Xs,
      Ub: () => ps,
      V: () => zs,
      Vb: () => Vs,
      Yb: () => as,
      Z: () => vs,
      bb: () => Qs,
      db: () => Fs,
      e: () => Gs,
      eb: () => is,
      f: () => ts,
      gb: () => Os,
      hb: () => ns,
      i: () => ms,
      j: () => Zs,
      kb: () => ks,
      m: () => rs,
      nb: () => xs,
      o: () => Bs,
      pb: () => Is,
      q: () => cs,
      r: () => ws,
      rb: () => Ls,
      s: () => Es,
      ub: () => us,
      w: () => Ws,
      wb: () => hs,
      xb: () => ys,
      yb: () => Ts,
      z: () => bs,
      zb: () => fs
    });
    const Ps = 32,
      as = 33.333333333333336,
      Ys = {
        AbiVersion: 0,
        Status: 1,
        LastError: 2,
        ErrorCount: 3,
        FrameIndex: 4,
        TicksRun: 5,
        TicksDropped: 6,
        Alpha: 7,
        NetOutPtr: 8,
        NetOutLen: 9,
        WorkerOutPtr: 10,
        WorkerOutLen: 11,
        EventsPtr: 12,
        EventsLen: 13,
        ScenePtr: 14,
        SceneLen: 15,
        TickIndex: 16,
        LastErrorDetail: 17,
        RenderPending: 18,
        GpuSampled: 19,
        GpuTimed: 20,
        GpuFrameUs: 21,
        TickUs: 22,
        RenderUs: 23,
        FirstView: 24,
        ChunksCancelled: 25,
        PingSent: 26,
        NetInKept: 27,
        FrameDraw: 28,
        Pacing: 29,
        PacingLagUs: 30,
        LoadSteps: 31
      },
      bs = {
        NotYet: 0,
        Drawn: 1,
        Backstop: 2,
        HeldBackstop: 3
      },
      gs = {
        NotDrawn: 0,
        Drawn: 1,
        Paced: 2
      },
      vs = {
        Refused: 0,
        Drawn: 1,
        Paced: 2,
        NotDrawn: 3
      },
      Fs = {
        AheadMask: 15,
        Defaulted: 128,
        LagsShift: 8,
        CountMask: 4095
      },
      zs = {
        TerrainDrawn: 1,
        ChunkRequested: 2,
        ChunkStored: 4,
        MeshLanded: 8,
        PlayerChunk: 16
      },
      Xs = {
        PlayerBound: 32,
        JoinPreload: 64
      },
      ds = 14,
      os = {
        ChunksReceived: 0,
        ChunksStored: 1,
        JobsSent: 2,
        JobsDone: 3,
        JobsInFlight: 4,
        WorkersLive: 5,
        WorkersRetired: 6,
        ViewQueuedPrograms: 7,
        FirstViewLinkMs: 8,
        FirstViewTerrainMs: 9,
        FirstViewHeldMs: 10,
        FirstViewOtherMs: 11,
        FirstViewGaps: 12,
        FirstViewGapMs: 13
      },
      Bs = {
        Look: 0,
        Remesh: 1,
        CameraSet: 2
      },
      Os = 8,
      is = 1,
      Ds = {
        Edit: 0,
        Sent: 1,
        Done: 2,
        Failed: 3,
        Shown: 4,
        Replaced: 5,
        Emptied: 6
      },
      ts = 6,
      Gs = 1,
      Zs = {
        SetCamDir: 0,
        Forced: 1,
        ScriptedTake: 2,
        ScriptedPose: 3,
        ScriptedRelease: 4
      },
      Us = {
        KeyDown: 1,
        KeyUp: 2,
        MouseMove: 3,
        MouseDown: 4,
        MouseUp: 5,
        Wheel: 6,
        TouchStart: 7,
        TouchMove: 8,
        TouchEnd: 9,
        TouchCancel: 10,
        PointerLock: 11,
        Resize: 12,
        Focus: 13,
        Blur: 14,
        UiPrefs: 15,
        Binding: 16,
        UiCapture: 17,
        Sensitivity: 18,
        Joystick: 19,
        TouchButton: 20,
        TouchZone: 21,
        Options: 22,
        AntiCheat: 23,
        PadAction: 24,
        PadLook: 25,
        EnvPrefs: 32
      },
      Qs = {
        Frame: 1,
        Open: 2,
        Close: 3
      },
      Ws = {
        RawMessage: 1,
        CoreErrors: 2,
        LocalHurt: 16,
        AttackHit: 17,
        HealthChanged: 18,
        LocalPlayerBound: 19,
        ConnectionState: 20,
        ReconnectGrace: 5,
        GameCalls: 96,
        JoinPreloadEnded: 6,
        LocalTeleported: 21,
        PhysicsType: 22,
        VehicleEffect: 23,
        InputAction: 24,
        ZoomChanged: 25,
        ZoomDisabled: 26,
        SendRefused: 27,
        KeepAliveDue: 28,
        GameCamera: 29,
        BhopDisabled: 30,
        TickEnd: 32,
        EntitySpawned: 33,
        EntityDespawned: 34,
        ChangeBlockFail: 39,
        ChangeBlockFailEnd: 46,
        InventoryEvent: 48,
        HeldItemChanged: 49,
        ShotDamage: 50,
        EnchantOffer: 51,
        UiEvent: 52,
        EntityInfoChanged: 53,
        ChunkSlot: 55,
        PlaySound: 40,
        SoundPos: 41,
        SoundSet: 42,
        SoundFade: 43,
        SoundStop: 44,
        SoundReset: 45,
        EnvLighting: 54,
        SkyImages: 64,
        ReplayFailed: 56,
        ReplayOption: 57,
        ReplayFilePart: 58,
        ReplayFileReady: 59,
        ReplayOpened: 60,
        ReplayUiEvent: 61,
        RecorderEvent: 62,
        Images: 128,
        ModelRequests: 129,
        ModelTaken: 130,
        RenderReload: 3,
        TerrainTexturesWanted: 4
      },
      Es = {
        EntityInfo: 1,
        EntityTable: 2,
        CoreErrors: 4,
        Other: 8,
        NetSession: 16,
        ItemsUi: 32,
        PlayerHud: 64,
        GameCalls: 128
      },
      cs = 4,
      Ss = 4,
      ps = 65535,
      Hs = {
        Open: 1,
        TooLarge: 2,
        NothingStaged: 3,
        NotPlayback: 4,
        NotOpen: 5,
        BadValue: 6,
        Crop: 7,
        NotLive: 8,
        ModuleLoad: 9,
        ModuleTrap: 10,
        Port: 11
      },
      Ks = {
        Busy: 0,
        Range: 1,
        OtherBody: 2,
        TooLarge: 3,
        Corrupt: 4,
        Ended: 5
      },
      ns = 88,
      Is = 0,
      ks = 24,
      xs = 48,
      Ls = 80,
      Ts = {
        FilePartDone: 526,
        FileDone: 527,
        Control: 528,
        Prefs: 529,
        Option: 530,
        FlyingText: 531,
        PlayerKilled: 532,
        Killfeed: 533,
        Session: 534
      },
      ls = {
        ToggleRecording: 0,
        SaveClip: 1,
        ViewerOpened: 2,
        ViewerClosed: 3
      },
      As = {
        Clip: 0,
        Recording: 1,
        Edited: 2
      },
      fs = {
        RecordingStarted: 0,
        RecordingStopped: 1,
        RecordingDiscarded: 2,
        ClipSaved: 3,
        ClipEmpty: 4,
        ClippingNotOn: 5,
        Disallowed: 6,
        ClippingOn: 7,
        ClippingOff: 8,
        LimitReached: 9,
        ClipSettingsChanged: 10,
        SaveBusy: 11,
        CloseViewerFirst: 12,
        FileDiscarded: 13,
        SaveFailed: 14,
        RecordingTurnedOff: 15
      },
      Rs = {
        Cleared: 0,
        Text: 1,
        Int: 2,
        Double: 3
      },
      ys = 65535,
      Cs = {
        FlyingText: 1,
        PlayerKilled: 2,
        Killfeed: 3
      },
      es = {
        None: 0,
        Paused: 1,
        Playing: 2,
        Cropping: 3,
        Loading: 4
      },
      hs = 2,
      Ns = {
        UiText: 0,
        Environment: 6,
        Hud: 12,
        Count: 19
      },
      us = ["RightInfoText", "middleTextTop", "middleTextUpper", "middleTextLower", "crosshairText", "headerChips", "skyBox", "fogColourOverride", "fogChunkDistanceOverride", "cameraTint", "fogOnSkybox", "fogBlockDistanceOverride", "_health", "_totalMaxHealth", "_shield", "maxShield", "_aura", "auraPerLevel", "maxAuraLevel"],
      Vs = {
        SkyTable: 600,
        SkyImagesReady: 601,
        SkyTableHeaderBytes: 8,
        SkyTableEntryBytes: 92,
        SkyImagesReadyBytes: 32,
        KindNone: 0,
        KindCustom: 1,
        KindEarth: 2,
        AddedId: 65534,
        MaxAdded: 32,
        CubeFaces: 6,
        Failed: 0
      },
      ws = {
        Bytes: 88,
        Inclination: 0,
        Turbidity: 1,
        Luminance: 2,
        Rayleigh: 3,
        MieCoefficient: 4,
        MieDirectionalG: 5,
        Distance: 6,
        Azimuth: 7,
        Params: 8,
        SunPosition: 256,
        CameraOffsetX: 512,
        CameraOffsetY: 1024,
        CameraOffsetZ: 2048,
        Up: 4096,
        VertexTint: 8192,
        UseSunPosition: 16384,
        Dithering: 32768,
        InfiniteDistance: 65536,
        SunPositionAt: 32,
        CameraOffsetAt: 44,
        UpAt: 56,
        VertexTintAt: 68,
        PresentAt: 80,
        FlagsAt: 84
      },
      rs = {
        None: 0,
        InputOverCapacity: 1,
        InputTruncated: 2,
        InputUnknownKind: 3,
        InputNonFinite: 4,
        NetOverCapacity: 16,
        NetTruncated: 17,
        NetOversize: 18,
        NetBadKind: 19,
        NetConnUnknown: 20,
        NetConnBackwards: 21,
        WorkerOverCapacity: 32,
        WorkerTruncated: 33,
        WorkerUnknownKind: 34,
        TimeNonFinite: 48,
        TimeBackwards: 49,
        GameCallThrew: 50,
        ResumeUnconsumed: 51,
        CallLogMismatch: 52,
        TerrainTextureRefused: 53,
        TerrainTextureMissing: 54,
        ShaderPackRefused: 55,
        ReserveTooLarge: 64,
        ReserveFailed: 65,
        GrowFailed: 66,
        EventOversize: 80,
        OutputFull: 81,
        StateCorrupt: 128,
        OriginRefused: 129,
        CoreBusy: 138,
        WorldWorldgenRefused: 88,
        WorldWorldgenResultMalformed: 89,
        WorldBlockDataInvalid: 90,
        WorldNetDecode: 96,
        WorldChunkId: 97,
        WorldChunkVoxels: 98,
        WorldChunkLight: 99,
        WorldSendFailed: 100,
        WorldEditInvalid: 101,
        WorldPlayerInvalid: 102,
        WorldNoVoxels: 103,
        WorldStoreCorrupt: 224,
        WorldWorldgenTrapped: 226,
        WorldRegistryInvalid: 227,
        WorldStreamStartInvalid: 228,
        PresentationRigRefused: 160,
        PresentationSceneRefused: 161,
        PresentationModelMissing: 162,
        PresentationAnimDecode: 163,
        PresentationSettingDecode: 164,
        PresentationParticleDecode: 165,
        PresentationNodeUnknown: 166,
        PresentationStateFull: 167,
        PresentationBindingUnfit: 168,
        PresentationClipUnplayable: 169,
        PresentationObjectOpsDropped: 170,
        PresentationImageFailed: 171,
        PresentationDracoFailure: 144,
        NetNotGameRoom: 184,
        NetEnvelope: 185,
        NetMessageDecode: 186,
        NetNoHandshake: 187,
        NetRejoin: 188,
        NetHandshake: 189,
        NetSchemaDesync: 136,
        ReplicationUnknownType: 192,
        ReplicationBadId: 193,
        ReplicationFull: 194,
        ReplicationNamesFull: 195,
        ReplicationRosterFull: 196,
        ReplicationEffectsFull: 197,
        ReplicationNoDecoder: 198,
        ReplicationResetFailed: 137,
        OptionsMalformed: 56,
        OptionsRecordBad: 57,
        ItemsDeadlinesFull: 73,
        ItemsThrowablesFull: 75,
        ItemsSendLatchFull: 76,
        ItemsBadSlotJson: 77,
        ItemsUnknownItem: 78,
        ItemsMessageDecode: 79,
        ItemsRecipeBad: 82,
        ItemsSendFailed: 83,
        ItemsMarkerLost: 84,
        ItemsCallStackFull: 85,
        ItemsUiDropsFull: 272,
        ItemsReplayRefused: 273,
        ApiCmdUnknownKind: 67,
        ApiCmdBadLength: 68,
        ApiCmdTruncated: 69,
        ApiQueryBadArgs: 70,
        ApiScratchTooLarge: 71,
        AudioUnknownSound: 86,
        JobsRefused: 104,
        JobsResultMalformed: 105,
        JobsUnknownJob: 106,
        JobsWorkerIndexInvalid: 107,
        JobsWorkerOutFull: 108,
        JobsTablesRefused: 109,
        JobsVisInputRefused: 110,
        JobsKeyInvalid: 111,
        JobsTrapped: 288,
        JobsTrapGaveUp: 289,
        JobsTablesRetired: 290,
        JobsHeapGaveUp: 291,
        JobsTablesTrapped: 232,
        JobsWorkerTablesRefused: 233,
        EffectsUnknownPreset: 256,
        EffectsParticleCmdBad: 257,
        EffectsParticleKeysFull: 258,
        EffectsUnknownAnchor: 259,
        EffectsGrowingFull: 260,
        EffectsMessageDecode: 261,
        EnvUnknownSky: 264,
        EnvSkyTableBad: 265,
        EnvSkyRowsRefused: 266,
        EnvSkyReleasesLost: 267,
        EnvOverlayRowsRefused: 268,
        SendsSendRefused: 58,
        SendsSendMalformed: 59,
        SendsSendQueueFull: 60,
        SendsAntiCheatRecordBad: 61,
        SendsSendFailed: 62,
        RenderDeviceLost: 176,
        RenderSceneRowNotDrawn: 177,
        RenderChunkMeshNotDrawn: 178,
        RenderShaderPackNotRun: 179,
        RenderInternal: 180,
        RenderCaveCullingOff: 181,
        RenderGlErrorAfterRestore: 182,
        RenderSerialLinks: 183,
        RenderOutOfMemory: 200,
        RenderValidation: 201,
        RenderSurfaceUnusable: 202,
        RenderPipelineFailed: 203,
        RenderStateCorrupt: 204,
        RenderDeviceUnrecoverable: 205,
        PlayerMessageDecode: 112,
        PlayerMovementFailed: 113,
        PlayerPhysicsFailed: 114,
        PlayerConfirmQueueFull: 115,
        PlayerSendFailed: 116,
        PlayerBadPhysicsState: 117,
        PlayerBadOverride: 118,
        PlayerNonFinitePosition: 119,
        PlayerEventsFull: 120,
        PlayerMultiplierSetDropped: 121,
        CameraNonFinite: 126,
        CameraCmdBad: 127,
        CameraScriptedPoseRefused: 296,
        InputBadKey: 122,
        InputBadAction: 123,
        InputBadTouch: 124,
        InputEdgesFull: 125,
        ReplayDrops: 87,
        ReplayRecorderDrops: 304
      },
      ms = 8,
      sM = {
        GameCodeMessage: 4,
        NewOtherEntitySettings: 23,
        NewClientOptions: 37,
        Chat: 64,
        ChatRemoved: 108,
        UiRequestPopup: 8,
        TaskProgress: 9,
        CustomKillfeed: 15,
        TopRightHelper: 24,
        NewUiRequest: 51,
        PlayerKilled: 61,
        OverShopInfo: 43,
        ShowShopTutorial: 76,
        SetCookie: 0,
        LeaveValues: 85,
        CustomAnalyticsEvent: 31,
        ProgressionEvent: 19,
        ResourceEvent: 22,
        LeaderboardResponse: 30,
        ResumeComplete: 105,
        ProgressBarUpdate: 33,
        RemoveMiddleScreenBar: 90,
        WorldVariation: 5,
        EditItemCraftingRecipes: 78
      },
      MM = ["interactionPrompt", "showDamageAmounts", "killfeedColour", "colorInLobbyLeaderboard", "lobbyLeaderboardValues", "lobbyLeaderboardTags", "alwaysInInterest"]
  },
  6510: (ss, Ms, qs) => {
    qs.d(Ms, {
      $c: () => BM,
      $d: () => Rs,
      A: () => bs,
      Bc: () => OM,
      Bd: () => Ps.Lb,
      Be: () => Us,
      Cb: () => zs,
      Cd: () => Ps.Ob,
      Dc: () => as.i,
      De: () => ws,
      E: () => ks,
      Eb: () => Ps.H,
      Ed: () => Ps.Pb,
      Fd: () => ds,
      Fe: () => Ts,
      G: () => iM,
      Ge: () => Ls,
      Hc: () => ts,
      I: () => sM,
      Ib: () => hs,
      Id: () => ps,
      Jc: () => gM,
      Kb: () => PM,
      Ke: () => xs,
      Lb: () => ms,
      Ld: () => Ps.Rb,
      M: () => Ps.m,
      Mb: () => Ps.L,
      Mc: () => Ps.hb,
      Md: () => Ps.Ub,
      Me: () => vs,
      Nc: () => Ps.kb,
      Ne: () => ls,
      Ob: () => aM,
      Pc: () => Ps.nb,
      Pe: () => GM,
      Q: () => Fs,
      Qb: () => bM,
      Qd: () => Ps.Yb,
      Qe: () => Bs,
      Rc: () => Ps.pb,
      U: () => Ps.o,
      Ub: () => Ps.O,
      Ud: () => Ys,
      Vc: () => Ps.rb,
      Wb: () => Ps.Z,
      Wc: () => Ps.xb,
      Wd: () => Ds,
      Y: () => qM,
      Zb: () => as.d,
      Zd: () => dM,
      _c: () => DM,
      ab: () => Ps.q,
      bc: () => cs,
      cd: () => vM,
      ce: () => Cs,
      e: () => YM,
      eb: () => rs,
      ed: () => Ps.yb,
      fc: () => As,
      fe: () => fs,
      g: () => is,
      ge: () => Ns,
      i: () => Os,
      ib: () => Ps.w,
      ic: () => ns,
      id: () => Ps.zb,
      kd: () => Ps.Bb,
      l: () => oM,
      lc: () => Hs,
      le: () => es,
      m: () => Ss,
      mb: () => Ps.z,
      mc: () => Ps.bb,
      od: () => MM,
      pb: () => Ps.B,
      pc: () => Is,
      pe: () => Vs,
      q: () => Es,
      r: () => Ps.i,
      rb: () => Xs,
      sb: () => Gs,
      sc: () => Qs,
      sd: () => Ps.Eb,
      se: () => us,
      ub: () => Ps.C,
      v: () => JM,
      vd: () => Ps.Hb,
      wb: () => Ps.E,
      wc: () => zM,
      we: () => XM,
      yb: () => ys,
      yd: () => Ps.Ib,
      z: () => Ks,
      zb: () => FM,
      zc: () => Zs,
      ze: () => tM
    });
    var Ps = qs(6512),
      as = qs(3785);
    const Ys = Math.round(1e3 / Ps.Yb),
      bs = 4,
      gs = 2;

    function vs() {
      return crypto.getRandomValues(new Uint32Array(gs))
    }
    const Fs = {
        Ok: 0,
        Errors: 1,
        Fatal: 2
      },
      zs = 16,
      Xs = {
        Draws: 1,
        NetAll: 2,
        StopForSends: 4
      },
      ds = 3,
      os = {
        ShowFog: 1,
        Lighting: 2,
        ChunkFade: 4,
        CellLight: 8,
        CellLightUnlit: 16
      };

    function Bs(ss) {
      return (ss.nametagsHidden ? Ws.NametagsHidden : 0) | (ss.crouchToggle ? Ws.CrouchToggle : 0) | (ss.bhopDisabled ? Ws.BhopDisabled : 0) | (ss.disableBobbing ? Ws.DisableBobbing : 0) | (ss.hitFreezeOff ? Ws.HitFreezeOff : 0) | (ss.hitFreezeFull ? Ws.HitFreezeFull : 0) | (null !== ss.ezTowering ? Ws.EzTowering : 0) | ("jump" === ss.ezTowering ? Ws.EzTowerJump : 0) | (ss.ezBridging ? Ws.EzBridging : 0) | (ss.showChunkBorders ? Ws.ShowChunkBorders : 0) | (ss.touchWalk ? Ws.TouchWalk : 0) | (ss.edgeGuard ? Ws.EdgeGuard : 0) | (ss.edgeGuardLong ? Ws.EdgeGuardLong : 0)
    }
    const Os = {
        Flags: 0,
        PhysicsVersion: 1,
        InbuiltOverwritten: 2,
        AltComplete: 3,
        ProbeUsedProp: 4
      },
      is = {
        Ready: 1,
        SendFnReplaced: 2,
        Butto: 4,
        IdentityChanged: 32,
        CheckFuncHit: 128,
        OriginStackHit: 256
      },
      Ds = {
        None: 0,
        Untrusted: 2,
        FewProperties: 3,
        CheckFunc: 4,
        NotEvent: 5,
        En: 6,
        Fr: 7
      },
      ts = {
        StackCheck: 0,
        ConfirmMesh: 1,
        IndexPassReplaced: 2,
        ProductSubChanged: 3,
        RenderStatus: 4,
        Held: 6,
        PlayerKilledSubs: 7
      },
      Gs = 5,
      Zs = 4294967295;

    function Us(ss) {
      const Ms = {
        off: 0,
        lit: os.CellLight,
        all: os.CellLight | os.CellLightUnlit
      } [ss.cellLight];
      return (ss.showFog ? os.ShowFog : 0) | (ss.lighting ? os.Lighting : 0) | (ss.chunkFade ? os.ChunkFade : 0) | Ms
    }
    const Qs = {
        ResetFirst: 1,
        AdStart: 2,
        PreventMovement: 4,
        AdEnd: 8,
        PayloadMaxBytes: 1 << 20
      },
      Ws = {
        NametagsHidden: 1,
        CrouchToggle: 2,
        BhopDisabled: 4,
        DisableBobbing: 8,
        EzTowering: 16,
        EzBridging: 32,
        ShowChunkBorders: 64,
        TouchWalk: 128,
        EdgeGuard: 256,
        EdgeGuardLong: 512,
        EzTowerJump: 1024,
        HitFreezeOff: 2048,
        HitFreezeFull: 4096,
        All: 8191
      },
      Es = {
        Release: 1,
        KeepTouches: 2
      },
      cs = {
        Point: 1,
        Stamped: 2
      },
      Ss = {
        Add: 1,
        Clear: 2
      },
      ps = 1,
      Hs = 8,
      Ks = 16777215,
      ns = 4,
      Is = {
        Resume: 1
      },
      ks = {
        Held: 1
      };

    function xs(ss, Ms) {
      return (ss | Ms << 8) >>> 0
    }

    function Ls(ss) {
      return 255 & ss
    }

    function Ts(ss) {
      return ss >>> 8
    }

    function ls(ss) {
      return ss + 3 & -4
    }
    const As = 16777216,
      fs = 20;
    const Rs = 8,
      ys = 8,
      Cs = 16777216,
      es = {
        JobResult: 1,
        WorkerStarted: 2,
        WorkerLost: 3,
        WorldgenResult: 4,
        WorldgenStarted: 5,
        WorldgenLost: 6
      },
      hs = {
        Ok: 0,
        Refused: 1,
        Trapped: 2,
        NotHeld: 3,
        HeapRefused: 4
      },
      Ns = 16,
      us = {
        Lost: 0,
        Gone: 1
      },
      Vs = {
        Init: 1,
        Mesh: 2,
        WorldgenSeed: 3,
        Generate: 4,
        Retire: 5
      };

    function ws(ss) {
      return ss === Vs.WorldgenSeed || ss === Vs.Generate
    }
    const rs = 4,
      ms = 99,
      sM = {
        PAIRS_MAX: 16,
        FIXED_WORDS: 2,
        PAIR_WORDS: 2,
        WORDS_MAX: 34
      },
      MM = {
        BYTES: 12,
        WEBGPU: 1,
        GL: 2,
        WEBGPU_LOSSES_MAX: 2,
        LOST: 0,
        PIPELINE_FAILED: 1,
        RESTORE_LOST: 2
      },
      qM = {
        FRAMES: 65535,
        RESTORE_UNHELD: 65536,
        LINKS_RUNNING: 1 << 17,
        LINKS_IN_FLIGHT_SHIFT: 18,
        LINKS_IN_FLIGHT_MAX: 15,
        OLDEST_LINK_SHIFT: 22,
        OLDEST_LINK_MAX: 1023,
        OLDEST_LINK_UNIT_MS: 100
      },
      PM = {
        BYTES: 20,
        CHUNKS: 0,
        BYTES_HELD: 1,
        ASKED: 2,
        REPLACED: 3,
        DROPPED: 4
      },
      aM = 12,
      YM = 16,
      bM = 4,
      gM = 12,
      vM = {
        SessionBased: 1,
        ReplayOffer: 2
      },
      FM = 4,
      zM = 8,
      XM = 8,
      dM = {
        HEAD_BYTES: 28,
        UPDATE: 1,
        REMOVE: 2
      },
      oM = {
        Crit: 1,
        HitSelf: 2
      },
      BM = {
        BYTES: 16,
        STRING_TYPE_BYTES: 24,
        STRING_TYPE: 65535,
        ERROR: 65534
      },
      OM = {
        None: 0,
        Bytes: 1,
        Msgpack: 2,
        MsgpackBin: 3
      },
      JM = 12,
      iM = {
        Activated: 1,
        Error: 2,
        Left: 3,
        Closed: 4,
        Held: 5,
        Resumed: 6,
        ResumeRefused: 7
      },
      DM = 67108864;

    function tM(ss) {
      for (const [Ms, qs] of Object.entries(Ps.m))
        if (qs === ss) return Ms;
      return `Unknown${ss}`
    }

    function GM(ss) {
      return {
        status: ss[Ps.E.Status],
        lastError: ss[Ps.E.LastError],
        lastErrorDetail: ss[Ps.E.LastErrorDetail],
        errorCount: ss[Ps.E.ErrorCount],
        frameIndex: ss[Ps.E.FrameIndex],
        tickIndex: ss[Ps.E.TickIndex],
        renderPending: ss[Ps.E.RenderPending],
        firstView: ss[Ps.E.FirstView],
        chunksCancelled: ss[Ps.E.ChunksCancelled]
      }
    }
  },
  6504: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => bs,
      i: () => Ys,
      k: () => as
    });
    var Ps = qs(6510);

    function as(ss) {
      return "none" !== ss
    }

    function Ys(ss, Ms) {
      if (!ss) return "none";
      switch (Ms) {
        case Ps.pb.Drawn:
          return "drawn";
        case Ps.pb.Paced:
          return "paced";
        default:
          return "skipped"
      }
    }

    function bs(ss) {
      return "drawn" === ss
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);