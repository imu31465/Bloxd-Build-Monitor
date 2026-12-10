export const id = 119;
export const ids = [119, 120];
export const modules = {
  6964: (ff, tf, If) => {
    If.d(tf, {
      $: () => sf,
      A: () => lf,
      Ac: () => pf,
      B: () => Kf,
      Db: () => yf,
      Ec: () => ef,
      F: () => nf,
      Gb: () => gf,
      H: () => Ef,
      I: () => bf,
      Ic: () => tt,
      Jb: () => Wf,
      K: () => Lf,
      Lb: () => Zf,
      N: () => Of,
      Ob: () => mf,
      Q: () => It,
      Rb: () => Nf,
      T: () => zf,
      Ub: () => hf,
      X: () => uf,
      Xb: () => wf,
      _: () => Df,
      _b: () => Uf,
      ac: () => Sf,
      cb: () => af,
      d: () => rf,
      eb: () => kf,
      ec: () => Af,
      g: () => Jf,
      h: () => ft,
      ib: () => df,
      ic: () => vf,
      jb: () => Cf,
      l: () => Tf,
      mb: () => of,
      mc: () => qf,
      nb: () => Vf,
      nc: () => Gf,
      p: () => Hf,
      qc: () => xf,
      r: () => Xf,
      rb: () => Rf,
      sc: () => Mf,
      v: () => Bf,
      vb: () => Pf,
      vc: () => Qf,
      y: () => Ff,
      zb: () => jf,
      zc: () => Yf
    });
    const bf = 32,
      ef = 33.333333333333336,
      Lf = {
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
      nf = {
        NotYet: 0,
        Drawn: 1,
        Backstop: 2,
        HeldBackstop: 3
      },
      Ef = {
        NotDrawn: 0,
        Drawn: 1,
        Paced: 2
      },
      af = {
        Refused: 0,
        Drawn: 1,
        Paced: 2,
        NotDrawn: 3
      },
      df = {
        AheadMask: 15,
        Defaulted: 128,
        LagsShift: 8,
        CountMask: 4095
      },
      sf = {
        TerrainDrawn: 1,
        ChunkRequested: 2,
        ChunkStored: 4,
        MeshLanded: 8,
        PlayerChunk: 16,
        WorldgenQueued: 128,
        WorldgenGenerated: 256
      },
      Df = {
        PlayerBound: 32,
        JoinPreload: 64
      },
      zf = 14,
      uf = {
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
      Xf = {
        Look: 0,
        Remesh: 1,
        CameraSet: 2
      },
      of = 8,
      Cf = 1,
      wf = {
        Edit: 0,
        Sent: 1,
        Done: 2,
        Failed: 3,
        Shown: 4,
        Replaced: 5,
        Emptied: 6,
        Stale: 7,
        Audit: 8
      },
      Uf = {
        Empty: 1,
        OldGeneration: 2,
        Waiting: 4,
        KeptLast: 8
      },
      Jf = 6,
      rf = 1,
      Tf = {
        SetCamDir: 0,
        Forced: 1,
        ScriptedTake: 2,
        ScriptedPose: 3,
        ScriptedRelease: 4
      },
      Of = {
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
      kf = {
        Frame: 1,
        Open: 2,
        Close: 3
      },
      Kf = {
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
      lf = {
        EntityInfo: 1,
        EntityTable: 2,
        CoreErrors: 4,
        Other: 8,
        NetSession: 16,
        ItemsUi: 32,
        PlayerHud: 64,
        GameCalls: 128
      },
      Bf = 4,
      Qf = 4,
      Yf = 65535,
      Af = {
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
      Sf = {
        Busy: 0,
        Range: 1,
        OtherBody: 2,
        TooLarge: 3,
        Corrupt: 4,
        Ended: 5
      },
      Vf = 88,
      jf = 0,
      Rf = 24,
      Pf = 48,
      yf = 80,
      mf = {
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
      hf = {
        ToggleRecording: 0,
        SaveClip: 1,
        ViewerOpened: 2,
        ViewerClosed: 3
      },
      vf = {
        Clip: 0,
        Recording: 1,
        Edited: 2
      },
      Nf = {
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
      Gf = {
        Cleared: 0,
        Text: 1,
        Int: 2,
        Double: 3
      },
      Zf = 65535,
      xf = {
        FlyingText: 1,
        PlayerKilled: 2,
        Killfeed: 3
      },
      Mf = {
        None: 0,
        Paused: 1,
        Playing: 2,
        Cropping: 3,
        Loading: 4
      },
      Wf = 2,
      qf = {
        UiText: 0,
        Environment: 6,
        Hud: 12,
        Count: 19
      },
      gf = ["RightInfoText", "middleTextTop", "middleTextUpper", "middleTextLower", "crosshairText", "headerChips", "skyBox", "fogColourOverride", "fogChunkDistanceOverride", "cameraTint", "fogOnSkybox", "fogBlockDistanceOverride", "_health", "_totalMaxHealth", "_shield", "maxShield", "_aura", "auraPerLevel", "maxAuraLevel"],
      pf = {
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
      Ff = {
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
      Hf = {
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
      ft = 8,
      tt = {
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
      It = ["interactionPrompt", "showDamageAmounts", "killfeedColour", "colorInLobbyLeaderboard", "lobbyLeaderboardValues", "lobbyLeaderboardTags", "alwaysInInterest"]
  },
  6959: (ff, tf, If) => {
    If.d(tf, {
      $: () => Ff,
      $c: () => bf.ic,
      $d: () => yf,
      B: () => Af,
      Bb: () => bt,
      Bd: () => Zf,
      Cb: () => Hf,
      Cc: () => bf.Db,
      Eb: () => bf.T,
      Ed: () => vf,
      F: () => nf,
      Fb: () => et,
      Gb: () => nt,
      Gc: () => bf.Lb,
      Gd: () => Wf,
      Ib: () => bf.X,
      J: () => jf,
      Jc: () => Ut,
      Lc: () => Xt,
      Ld: () => xf,
      M: () => wt,
      Mb: () => bf.cb,
      Md: () => gf,
      N: () => ft,
      Nb: () => ef.h,
      Ob: () => lf,
      Oc: () => dt,
      Pc: () => bf.Ob,
      Pd: () => qf,
      Q: () => bf.p,
      Qb: () => hf,
      Rb: () => Sf,
      Sc: () => bf.Rb,
      Sd: () => Dt,
      Tc: () => bf.Ub,
      Td: () => Jt,
      U: () => df,
      Uc: () => tt,
      Vb: () => Yf,
      Wb: () => bf.eb,
      X: () => bf.r,
      Xc: () => bf.ac,
      Xd: () => Tf,
      Yc: () => bf.ec,
      Yd: () => pf,
      Z: () => It,
      _: () => bf.v,
      _b: () => Vf,
      ab: () => bf.B,
      bc: () => Of,
      cd: () => bf.nc,
      ce: () => Pf,
      d: () => Lt,
      eb: () => bf.F,
      ec: () => st,
      ed: () => bf.qc,
      f: () => Cf,
      fc: () => rf,
      ge: () => Rf,
      hd: () => bf.sc,
      ib: () => bf.H,
      ic: () => ot,
      j: () => of,
      jb: () => Df,
      je: () => af,
      k: () => ut,
      kd: () => zf,
      lb: () => Jf,
      lc: () => ef.m,
      le: () => mf,
      mb: () => bf.I,
      md: () => Qf,
      n: () => Bf,
      nb: () => bf.K,
      nd: () => bf.vc,
      ob: () => Gf,
      od: () => bf.zc,
      oe: () => rt,
      p: () => Kf,
      pb: () => ct,
      pc: () => Uf,
      pd: () => bf.Ec,
      rc: () => Et,
      rd: () => Lf,
      se: () => Xf,
      t: () => bf.h,
      tb: () => sf,
      tc: () => bf.nb,
      td: () => wf,
      ub: () => bf.N,
      wc: () => bf.rb,
      wd: () => zt,
      x: () => Ct,
      yb: () => Mf,
      yc: () => bf.vb,
      yd: () => Nf,
      zc: () => bf.zb
    });
    var bf = If(6964),
      ef = If(3924);
    const Lf = Math.round(1e3 / bf.Ec),
      nf = 4,
      Ef = 2;

    function af() {
      return crypto.getRandomValues(new Uint32Array(Ef))
    }
    const df = {
        Ok: 0,
        Errors: 1,
        Fatal: 2
      },
      sf = 16,
      Df = {
        Draws: 1,
        NetAll: 2,
        StopForSends: 4
      },
      zf = 3,
      uf = {
        ShowFog: 1,
        Lighting: 2,
        ChunkFade: 4,
        CellLight: 8,
        CellLightUnlit: 16
      };

    function Xf(ff) {
      return (ff.nametagsHidden ? kf.NametagsHidden : 0) | (ff.crouchToggle ? kf.CrouchToggle : 0) | (ff.bhopDisabled ? kf.BhopDisabled : 0) | (ff.disableBobbing ? kf.DisableBobbing : 0) | (null !== ff.ezTowering ? kf.EzTowering : 0) | ("jump" === ff.ezTowering ? kf.EzTowerJump : 0) | (ff.ezBridging ? kf.EzBridging : 0) | (ff.showChunkBorders ? kf.ShowChunkBorders : 0) | (ff.touchWalk ? kf.TouchWalk : 0) | (ff.edgeGuard ? kf.EdgeGuard : 0) | (ff.edgeGuardLong ? kf.EdgeGuardLong : 0)
    }
    const of = {
      Flags: 0,
      PhysicsVersion: 1,
      InbuiltOverwritten: 2,
      AltComplete: 3,
      ProbeUsedProp: 4
    }, Cf = {
      Ready: 1,
      SendFnReplaced: 2,
      Butto: 4,
      IdentityChanged: 32,
      CheckFuncHit: 128,
      OriginStackHit: 256
    }, wf = {
      None: 0,
      Untrusted: 2,
      FewProperties: 3,
      CheckFunc: 4,
      NotEvent: 5,
      En: 6,
      Fr: 7
    }, Uf = {
      StackCheck: 0,
      ConfirmMesh: 1,
      IndexPassReplaced: 2,
      ProductSubChanged: 3,
      RenderStatus: 4,
      Held: 6,
      PlayerKilledSubs: 7
    }, Jf = 5, rf = 4294967295;

    function Tf(ff) {
      const tf = {
        off: 0,
        lit: uf.CellLight,
        all: uf.CellLight | uf.CellLightUnlit
      } [ff.cellLight];
      return (ff.showFog ? uf.ShowFog : 0) | (ff.lighting ? uf.Lighting : 0) | (ff.chunkFade ? uf.ChunkFade : 0) | tf
    }
    const Of = {
        ResetFirst: 1,
        AdStart: 2,
        PreventMovement: 4,
        AdEnd: 8,
        PayloadMaxBytes: 1 << 20
      },
      kf = {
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
        All: 2047
      },
      Kf = {
        Release: 1,
        KeepTouches: 2
      },
      lf = {
        Point: 1,
        Stamped: 2
      },
      Bf = {
        Add: 1,
        Clear: 2
      },
      Qf = 1,
      Yf = 8,
      Af = 16777215,
      Sf = 4,
      Vf = {
        Resume: 1
      },
      jf = {
        Held: 1
      };

    function Rf(ff, tf) {
      return (ff | tf << 8) >>> 0
    }

    function Pf(ff) {
      return 255 & ff
    }

    function yf(ff) {
      return ff >>> 8
    }

    function mf(ff) {
      return ff + 3 & -4
    }
    const hf = 16777216,
      vf = 20;
    const Nf = 8,
      Gf = 8,
      Zf = 16777216,
      xf = {
        JobResult: 1,
        WorkerStarted: 2,
        WorkerLost: 3,
        WorldgenResult: 4,
        WorldgenStarted: 5,
        WorldgenLost: 6
      },
      Mf = {
        Ok: 0,
        Refused: 1,
        Trapped: 2,
        NotHeld: 3,
        HeapRefused: 4
      },
      Wf = 16,
      qf = {
        Lost: 0,
        Gone: 1
      },
      gf = {
        Init: 1,
        Mesh: 2,
        WorldgenSeed: 3,
        Generate: 4,
        Retire: 5
      };

    function pf(ff) {
      return ff === gf.WorldgenSeed || ff === gf.Generate
    }
    const Ff = 4,
      Hf = 99,
      ft = {
        PAIRS_MAX: 16,
        FIXED_WORDS: 2,
        PAIR_WORDS: 2,
        WORDS_MAX: 34
      },
      tt = {
        BYTES: 12,
        WEBGPU: 1,
        GL: 2,
        WEBGPU_LOSSES_MAX: 2,
        LOST: 0,
        PIPELINE_FAILED: 1,
        RESTORE_LOST: 2
      },
      It = {
        FRAMES: 65535,
        RESTORE_UNHELD: 65536,
        LINKS_RUNNING: 1 << 17,
        LINKS_IN_FLIGHT_SHIFT: 18,
        LINKS_IN_FLIGHT_MAX: 15,
        OLDEST_LINK_SHIFT: 22,
        OLDEST_LINK_MAX: 1023,
        OLDEST_LINK_UNIT_MS: 100
      },
      bt = {
        BYTES: 20,
        CHUNKS: 0,
        BYTES_HELD: 1,
        ASKED: 2,
        REPLACED: 3,
        DROPPED: 4
      },
      et = 12,
      Lt = 16,
      nt = 4,
      Et = 12,
      dt = {
        SessionBased: 1,
        ReplayOffer: 2
      },
      ct = 4,
      st = 8,
      Dt = 8,
      zt = {
        HEAD_BYTES: 28,
        UPDATE: 1,
        REMOVE: 2
      },
      ut = {
        Crit: 1,
        HitSelf: 2
      },
      Xt = {
        BYTES: 16,
        STRING_TYPE_BYTES: 24,
        STRING_TYPE: 65535,
        ERROR: 65534
      },
      ot = {
        None: 0,
        Bytes: 1,
        Msgpack: 2,
        MsgpackBin: 3
      },
      Ct = 12,
      wt = {
        Activated: 1,
        Error: 2,
        Left: 3,
        Closed: 4,
        Held: 5,
        Resumed: 6,
        ResumeRefused: 7
      },
      Ut = 67108864;

    function Jt(ff) {
      for (const [tf, If] of Object.entries(bf.p))
        if (If === ff) return tf;
      return `Unknown${ff}`
    }

    function rt(ff) {
      return {
        status: ff[bf.K.Status],
        lastError: ff[bf.K.LastError],
        lastErrorDetail: ff[bf.K.LastErrorDetail],
        errorCount: ff[bf.K.ErrorCount],
        frameIndex: ff[bf.K.FrameIndex],
        tickIndex: ff[bf.K.TickIndex],
        renderPending: ff[bf.K.RenderPending],
        firstView: ff[bf.K.FirstView],
        chunksCancelled: ff[bf.K.ChunksCancelled]
      }
    }
  },
  6955: (ff, tf, If) => {
    If.d(tf, {
      d: () => nf,
      h: () => Lf,
      k: () => ef
    });
    var bf = If(6959);

    function ef(ff) {
      return "none" !== ff
    }

    function Lf(ff, tf) {
      if (!ff) return "none";
      switch (tf) {
        case bf.ib.Drawn:
          return "drawn";
        case bf.ib.Paced:
          return "paced";
        default:
          return "skipped"
      }
    }

    function nf(ff) {
      return "drawn" === ff
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);