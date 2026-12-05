import { Link, useLocation, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { Arrow, Body, Chip, Container, btn, line } from "@/components/home/ui";

const EASE = [0.16, 1, 0.3, 1] as const;

const NotFound = () => {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen items-center bg-background pb-20 pt-36 text-foreground md:pt-44">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE }}
        >
          <Chip>Page Not Found</Chip>

          <h1 className="mt-6 font-display text-[clamp(7rem,30vw,19rem)] font-medium leading-[0.86] tracking-[-0.06em]">
            <span className="sr-only">Page not found: error </span>4<span className="text-kola">0</span>4
          </h1>

          <div className={`mt-10 grid grid-cols-1 gap-8 border-t ${line} pt-8 md:mt-14 lg:grid-cols-[1.25fr_1fr] lg:gap-16`}>
            <Body className="max-w-[44ch] md:text-[19px] md:leading-[31px]">
              Sorry, the page you're looking for doesn't exist or has been moved. Let's get you back on track.
            </Body>

            <div className="flex flex-col items-start lg:items-end">
              <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
                <Link to="/" className={`${btn.primary} w-full sm:w-auto`}>
                  Back to Home <Arrow />
                </Link>
                <Link to="/projects" className={`${btn.outline} w-full sm:w-auto`}>
                  Our Work
                </Link>
              </div>

              <button
                type="button"
                onClick={() => navigate(-1)}
                className="mt-5 inline-flex items-center gap-2 text-[14px] font-medium text-foreground/60 transition-colors hover:text-foreground"
              >
                <ArrowLeft size={15} />
                Go Back
              </button>
            </div>
          </div>

          <p className="mt-12 max-w-full break-words text-[11px] font-semibold uppercase tracking-[0.1em] text-foreground/35">
            Error Code: {location.pathname.substring(1) || "unknown"}
          </p>
        </motion.div>
      </Container>
    </div>
  );
};

export default NotFound;
