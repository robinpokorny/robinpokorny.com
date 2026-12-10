# Compile inline AMP CSS once per build instead of once per page.
module Jekyll
  Hooks.register :site, :pre_render do |site|
    main_scss_path = site.includes_load_paths
      .map { |dir| File.join(dir, 'main.scss') }
      .find { |path| File.file?(path) }
    next unless main_scss_path

    raw = File.read(main_scss_path)
    rendered = Liquid::Template.parse(raw).render('site' => site.site_payload['site'])
    converter = site.find_converter_instance(Jekyll::Converters::Scss)
    site.data['compiled_css'] = converter.convert(rendered)
  end
end
