PORT ?= 8080

.DEFAULT_GOAL := help
.PHONY: help build serve

help: ## Show this help
	@grep -hE '^[a-zA-Z0-9_.-]+:' $(MAKEFILE_LIST) | grep -vE '^[a-zA-Z0-9_.-]+:=' | \
		awk 'BEGIN {FS = ":"} /^\./ {next} {name = $$1; sub(/[[:blank:]]+$$/, "", name); doc = $$0; sub(/^[^#]*## /, "", doc); if (doc == $$0) sub(/^[^:]*:[[:blank:]]*/, "", doc); printf "  \033[36m%-20s\033[0m %s\n", name, doc}'

build: ## Render the pages to docs with pandoc
	@rm -rf docs
	@mkdir -p docs
	@-cp -r src/static/. docs/ 2> /dev/null || true
	@for f in src/pages/*.md; do \
		[ -e "$$f" ] || continue; \
		name=$$(basename "$${f%.md}"); \
		active_var=""; \
		case "$$name" in \
			index|actualiteit|gevraagd|opinie|thematiek) active_var="active_home" ;; \
			ons-voorstel|definitie-basisinkomen|specificatie-bedragen|apart-of-via-nib|tarieven-inkomstenbelasting|financieringsoverzicht|lijst-besparingen|inkomenseffecten|proefberekening|volledige-nota|waarom-obi) active_var="active_ons_voorstel" ;; \
			vermogen-belasten|box-2|box-3|eigen-huis|erfbelasting|schenkingen|bedrijfsopvolging|pensioenvermogens|betaaltax) active_var="active_vermogen_belasten" ;; \
			experimenten|nl-gemeenten-regelluwe-bijstand|nl-universiteit-leiden-lab-experiment|canada-mincome|finland-werklozen|ierland-kunstenaars|vs-gezondheid-jonge-minima|duitsland-diw-grundeinkommen|ez-pilotproject|vs-stockton-seed|canada-ontario-basic-income-pilot|spanje-b-mincome|duitsland-mein-grundeinkommen|vs-new-jersey-inkomensondersteuning|vs-gary-inkomensondersteuning|vs-rural-inkomensondersteuning|vs-seattle-denver-inkomensondersteuning|vs-alaska-permanent-fund-dividend) active_var="active_experimenten" ;; \
			andermans-ideeen|nl2040-garantie-inkomen|wat-is-het-garantie-inkomen-niet|waarom-negatieve-inkomstenbelasting|waarom-een-arbeidsplicht|ipe-huishoudtoeslagen|een-huishoudtoelage|belasting-naar-huishouden|werking-en-effecten|wouter-keller-standaardtoelage) active_var="active_andermans_ideeen" ;; \
			politiek-stelsel|tweede-kamer|eerste-kamer|provinciale-staten|onverenigbare-functies) active_var="active_politiek_stelsel" ;; \
			partijprogrammas|pro|vvd|d66|bbb|cda|sgp|christenunie|volt|ja21) active_var="active_partijprogrammas" ;; \
			contact) active_var="active_contact" ;; \
		esac; \
		pandoc "$$f" -o "docs/$$name.html" --template=src/templates/page.html \
			$${active_var:+--metadata "$$active_var=true"} || exit 1; \
	done

serve: ## Serve the site locally on PORT (default 8080)
	cd docs && python3 -m http.server $(PORT)
