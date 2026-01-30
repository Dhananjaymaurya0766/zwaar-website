import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import ProductImage2 from "../assets/ProductImage2.jpeg";

export default function ImgMediaCard1() {
  return (
    <Card
      sx={{
        maxWidth: { xs: "100%", sm: 360, md: 345 },
        margin: "auto",
        mt: { xs: 2, sm: 3 },
        boxShadow: 4,
      }}
    >
      <CardMedia
        component="img"
        image={ProductImage2}
        alt="Product Image"
        sx={{
          height: { xs: 280, sm: 350, md: 450 },
          objectFit: "cover",
        }}
      />

      <CardContent>
        <Typography
          gutterBottom
          variant="h5"
          sx={{ fontSize: { xs: "1.1rem", sm: "1.3rem" } }}
        >
          Washing Bar
        </Typography>

        <Typography
          variant="body2"
          sx={{
            color: "text.secondary",
            fontSize: { xs: "0.85rem", sm: "0.9rem" },
          }}
        >
          Detergent Bar — now remove tough stains easily with the power of ten
          hands. We understand that washing clothes and removing stains can be
          extremely tiring and cumbersome.
        </Typography>
      </CardContent>

      <CardActions
        sx={{
          justifyContent: "space-between",
          px: 2,
          pb: 2,
        }}
      >
        <Button size="small">Share</Button>
        <Button size="small">Learn More</Button>
      </CardActions>
    </Card>
  );
}
