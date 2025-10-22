new ModelFormat('lowpoly', {
        icon: 'icon-format_free',
        category: 'general',
        target: ['Godot (.glb)', 'Unity (.fbx)', 'glTF 2.0'],
        format_page: {
                content: [
                        {type: 'h3', text: tl('mode.start.format.informations')},
                        {
                                text: `* ${tl('format.lowpoly.info.mesh')}
* ${tl('format.lowpoly.info.terrain')}
* ${tl('format.lowpoly.info.characters')}
* ${tl('format.lowpoly.info.export')}`
                                        .replace(/\t+/g, '')
                        },
                ],
        },
        meshes: true,
        texture_meshes: true,
        billboards: true,
        armature_rig: true,
        bone_rig: true,
        splines: true,
        rotate_cubes: true,
        centered_grid: true,
        optional_box_uv: true,
        per_texture_uv_size: true,
        uv_rotation: true,
        vertex_color_ambient_occlusion: true,
        animated_textures: true,
        per_animator_rotation_interpolation: true,
        animation_loop_wrapping: true,
        animation_mode: true,
        paint_mode: true,
        pose_mode: true,
        display_mode: true,
        terrain_mode: true,
        character_mode: true,
        item_mode: true,
        scene_mode: true,
        image_editor: true,
        texture_folder: true,
        locators: true,
        pbr: true,
});
